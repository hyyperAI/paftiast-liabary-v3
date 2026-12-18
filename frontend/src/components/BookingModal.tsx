import { useState, useEffect, Fragment } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { bookings } from '../lib/api';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Label } from '@/components/ui/label';
import SuccessDialog from './SuccessDialog';
import { convertTo12Hour } from '../utils/timeFormat';
import type { Room, TimeSlot } from '../types/api';
import type { ApiError } from '../types/common';

interface StudentFormData {
  registrationNo: string;
  name: string;
  phoneNumber: string;
  email: string;
  semester: string;
  members: Array<{ name: string; registrationNo: string }>;
}

const studentFormSchema = z.object({
  registrationNo: z.string()
    .regex(/^[0-9]{4}-[A-Z]{2,3}-[0-9]{3,4}$/, 'Invalid registration number (e.g., 2021-CS-123)'),
  name: z.string()
    .min(2, 'Name must have at least 2 words')
    .regex(/^[a-zA-Z\s]+$/, 'Name should only contain letters'),
  phoneNumber: z.string()
    .regex(/^\+92[0-9]{10}$/, 'Invalid phone number (e.g., +923001234567)'),
  email: z.string().email('Invalid email address'),
  semester: z.string().min(1, 'Semester is required'),
  members: z.array(z.object({
    name: z.string().min(1, 'Member name is required'),
    registrationNo: z.string().regex(/^[0-9]{4}-[A-Z]{2,3}-[0-9]{3,4}$/, 'Invalid registration number'),
  })),
});

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room;
  timeSlot: TimeSlot;
  date: Date;
}

const BookingModal = ({ isOpen, onClose, room, timeSlot, date }: BookingModalProps) => {
  const queryClient = useQueryClient();
  const [totalMembers, setTotalMembers] = useState(1);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentFormSchema),
    defaultValues: {
      registrationNo: '',
      name: '',
      phoneNumber: '',
      email: '',
      semester: '',
      members: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'members',
  });

  // Reset form and members when modal opens
  useEffect(() => {
    if (isOpen) {
      reset({
        registrationNo: '',
        name: '',
        phoneNumber: '',
        email: '',
        semester: '',
        members: [],
      });
      setTotalMembers(1);
      setShowSuccessDialog(false);
    }
  }, [isOpen, reset]);

  // Sync fields with totalMembers
  useEffect(() => {
    if (!isOpen) return;

    const newMembers = Math.max(0, totalMembers - 1);
    const currentCount = fields.length;

    // Add fields if needed
    if (newMembers > currentCount) {
      for (let i = currentCount; i < newMembers; i++) {
        append({ name: '', registrationNo: '' });
      }
    }
    // Remove fields if needed
    else if (newMembers < currentCount) {
      for (let i = currentCount - 1; i >= newMembers; i--) {
        remove(i);
      }
    }
  }, [isOpen, totalMembers, fields.length, append, remove]);

  const bookingMutation = useMutation({
    mutationFn: (data: StudentFormData) => {
      const bookingData = {
        roomId: room.id,
        registrationNo: data.registrationNo,
        applicantName: data.name,
        applicantPhone: data.phoneNumber,
        applicantEmail: data.email,
        applicantSemester: data.semester,
        groupMemberCount: totalMembers,
        members: data.members.length > 0 ? data.members : undefined,
      };
      return bookings.create(bookingData);
    },
    onSuccess: () => {
      setShowSuccessDialog(true);
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
    },
    onError: (error: ApiError) => {
      toast.error(error.response?.data?.message || 'Booking failed. Please try again.');
    },
  });

  const onSubmit = (data: StudentFormData) => {
    bookingMutation.mutate(data);
  };

  const handleTotalMembersChange = (count: number) => {
    const newCount = Math.max(1, Math.min(5, count));
    setTotalMembers(newCount);
  };

  const handleRemoveMember = (index: number) => {
    remove(index);
    // Also update total members to keep them in sync
    setTotalMembers(totalMembers - 1);
  };

  return (
    <Fragment>
      <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" role="dialog" aria-labelledby="booking-modal-title" aria-describedby="booking-modal-description">
        <DialogHeader>
          <DialogTitle id="booking-modal-title">Book Study Room</DialogTitle>
          <DialogDescription id="booking-modal-description">
            Confirm the room and time, then add your details and any optional group members.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2 rounded-lg bg-muted p-4" aria-label="Booking details">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Room:</span>
              <span className="font-medium">Room {room.roomNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date:</span>
              <span className="font-medium">{date.toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Time:</span>
              <span className="font-medium">{convertTo12Hour(timeSlot)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium text-foreground">Queue: {Math.max(0, room.queueCount - 1)}/5</span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6" role="form" aria-label="Booking form">
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-foreground">Student Details</h3>

              <div className="grid grid-cols-1 gap-4">
                <Field data-invalid={!!errors.registrationNo}>
                  <FieldLabel htmlFor="registrationNo">Registration Number</FieldLabel>
                  <Input
                    id="registrationNo"
                    placeholder="2021-CS-123"
                    {...register('registrationNo')}
                    aria-label="Student registration number"
                  />
                  <FieldError>{errors.registrationNo?.message}</FieldError>
                </Field>

                <Field data-invalid={!!errors.name}>
                  <FieldLabel htmlFor="name">Full Name</FieldLabel>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    {...register('name')}
                    aria-label="Student full name"
                  />
                  <FieldError>{errors.name?.message}</FieldError>
                </Field>

                <Field data-invalid={!!errors.phoneNumber}>
                  <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
                  <Input
                    id="phoneNumber"
                    placeholder="+923001234567"
                    {...register('phoneNumber')}
                    aria-label="Student phone number"
                  />
                  <FieldError>{errors.phoneNumber?.message}</FieldError>
                </Field>

                <Field data-invalid={!!errors.email}>
                  <FieldLabel htmlFor="email">Email Address</FieldLabel>
                  <Input
                    id="email"
                    placeholder="student@paf-iast.edu.pk"
                    type="email"
                    {...register('email')}
                    aria-label="Student email address"
                  />
                  <FieldError>{errors.email?.message}</FieldError>
                </Field>

                <Field data-invalid={!!errors.semester}>
                  <FieldLabel htmlFor="semester">Semester</FieldLabel>
                  <Controller
                    control={control}
                    name="semester"
                    render={({ field }) => (
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger id="semester" className="w-full" aria-label="Student current semester">
                          <SelectValue placeholder="Select semester" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1st">1st Semester</SelectItem>
                          <SelectItem value="2nd">2nd Semester</SelectItem>
                          <SelectItem value="3rd">3rd Semester</SelectItem>
                          <SelectItem value="4th">4th Semester</SelectItem>
                          <SelectItem value="5th">5th Semester</SelectItem>
                          <SelectItem value="6th">6th Semester</SelectItem>
                          <SelectItem value="7th">7th Semester</SelectItem>
                          <SelectItem value="8th">8th Semester</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError>{errors.semester?.message}</FieldError>
                </Field>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-foreground">Group Members (Optional)</h3>

              <div>
                <Label id="total-members-label" className="mb-2">
                  Total Members (1-5)
                </Label>
                <div className="flex gap-2" role="group" aria-labelledby="total-members-label">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => handleTotalMembersChange(totalMembers - 1)}
                    disabled={totalMembers <= 1}
                    className="w-10"
                    aria-label="Decrease member count"
                  >
                    -
                  </Button>
                  <div
                    className="flex-1 rounded-md bg-muted py-2 text-center font-medium"
                    aria-live="polite"
                    aria-atomic="true"
                    role="status"
                  >
                    {totalMembers}
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => handleTotalMembersChange(totalMembers + 1)}
                    disabled={totalMembers >= 5}
                    className="w-10"
                    aria-label="Increase member count"
                  >
                    +
                  </Button>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Total members including yourself. Add group members below.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {fields.map((field, idx) => (
                  <div key={field.id} className="flex flex-col gap-3 rounded-lg bg-muted/50 p-4">
                    <div className="flex justify-between items-center">
                      <Label className="text-sm font-medium">
                        Member {idx + 1} Details
                      </Label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemoveMember(idx)}
                        className="h-8 text-destructive hover:text-destructive"
                        aria-label={`Remove member ${idx + 1}`}
                      >
                        Remove
                      </Button>
                    </div>
                    <Field data-invalid={!!errors.members?.[idx]?.name}>
                      <Input
                        placeholder="Member Name"
                        {...register(`members.${idx}.name`)}
                        aria-label={`Member ${idx + 1} name`}
                      />
                      <FieldError>{errors.members?.[idx]?.name?.message}</FieldError>
                    </Field>
                    <Field data-invalid={!!errors.members?.[idx]?.registrationNo}>
                      <Input
                        placeholder="2021-CS-456"
                        {...register(`members.${idx}.registrationNo`)}
                        aria-label={`Member ${idx + 1} registration number`}
                      />
                      <FieldError>{errors.members?.[idx]?.registrationNo?.message}</FieldError>
                    </Field>
                  </div>
                ))}
                {fields.length === 0 && (
                  <p className="py-4 text-center text-sm text-muted-foreground">
                    No additional members. You will be booking alone.
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-2 border-t border-border pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
                className="flex-1"
                disabled={bookingMutation.isPending}
                aria-label="Cancel booking and close modal"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
                disabled={bookingMutation.isPending}
                aria-label="Submit booking request"
              >
                {bookingMutation.isPending ? 'Submitting...' : 'Submit Booking'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>

    {/* Success Dialog */}
    <SuccessDialog
      isOpen={showSuccessDialog}
      onClose={() => {
        setShowSuccessDialog(false);
        onClose();
        reset();
      }}
      roomNumber={room.roomNumber}
      date={date}
      timeSlot={timeSlot}
      queuePosition={Math.max(0, room.queueCount || 0)}
    />
    </Fragment>
  );
};

export default BookingModal;
