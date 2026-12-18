import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { getNext3WorkingDays } from '../utils/dateHelpers';

// Every room offers these slots. Kept in sync with prisma/seed.ts.
const TIME_SLOTS = [
  '9:00-10:00',
  '10:00-11:00',
  '11:00-12:00',
  '12:00-13:00',
  '13:00-14:00',
  '14:00-15:00',
  '15:00-16:00',
  '16:00-17:00',
];

const ROOM_NUMBERS = [1, 2];

const startOfDay = (date: Date): Date => {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
};

const nextDay = (date: Date): Date => {
  const day = new Date(date);
  day.setDate(day.getDate() + 1);
  return day;
};

// Slot rows are written once by prisma/seed.ts, so they go stale as days pass
// and the grid shows "No slot" for dates the user is still allowed to pick.
// Top up whatever is missing before reading: an empty slot is just a row with
// status ACTIVE that nobody has booked yet.
const ensureSlotsExist = async (days: Date[]): Promise<void> => {
  const existing = await prisma.room.findMany({
    where: { date: { gte: days[0], lt: nextDay(days[days.length - 1]) } },
    select: { roomNumber: true, date: true, timeSlot: true },
  });

  const present = new Set(
    existing.map((room) => `${startOfDay(room.date).getTime()}|${room.roomNumber}|${room.timeSlot}`)
  );

  for (const day of days) {
    for (const roomNumber of ROOM_NUMBERS) {
      for (const timeSlot of TIME_SLOTS) {
        if (present.has(`${day.getTime()}|${roomNumber}|${timeSlot}`)) continue;

        // Upsert keeps this safe if two requests top up the same day at once.
        await prisma.room.upsert({
          where: {
            roomNumber_date_timeSlot: { roomNumber, date: day, timeSlot },
          },
          update: {},
          create: { roomNumber, date: day, timeSlot, status: 'ACTIVE' },
        });
      }
    }
  }
};

export const getRooms = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { date } = req.query;

    // Bookings are only accepted for the next 3 working days, so that window is
    // the only one that ever needs slot rows.
    const bookableDays = getNext3WorkingDays();
    await ensureSlotsExist(bookableDays);

    const singleDay = date ? startOfDay(new Date(date as string)) : null;
    const from = singleDay ?? bookableDays[0];
    const to = nextDay(singleDay ?? bookableDays[bookableDays.length - 1]);

    const rooms = await prisma.room.findMany({
      where: {
        date: {
          gte: from,
          lt: to,
        },
      },
      include: {
        bookings: {
          include: {
            student: {
              select: {
                id: true,
                registrationNo: true,
              },
            },
          },
        },
      },
      orderBy: [
        { date: 'asc' },
        { roomNumber: 'asc' },
        { timeSlot: 'asc' },
      ],
    });

    res.status(200).json({
      success: true,
      data: {
        rooms,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getRoomById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const room = await prisma.room.findUnique({
      where: { id },
      include: {
        bookings: {
          include: {
            student: {
              select: {
                id: true,
                registrationNo: true,
              },
            },
            members: true,
          },
        },
      },
    });

    if (!room) {
      return res.status(404).json({
        success: false,
        error: {
          code: 404,
          message: 'Room not found',
        },
      });
    }

    res.status(200).json({
      success: true,
      data: {
        room,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getRoomAvailability = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { date } = req.query;

    const queryDate = date ? new Date(date as string) : new Date();

    const rooms = await prisma.room.findMany({
      where: {
        roomNumber: parseInt(id),
        date: {
          gte: queryDate,
        },
      },
      include: {
        bookings: {
          include: {
            student: {
              select: {
                id: true,
                registrationNo: true,
              },
            },
          },
        },
      },
      orderBy: [
        { date: 'asc' },
        { timeSlot: 'asc' },
      ],
    });

    res.status(200).json({
      success: true,
      data: {
        slots: rooms,
      },
    });
  } catch (error) {
    next(error);
  }
};
