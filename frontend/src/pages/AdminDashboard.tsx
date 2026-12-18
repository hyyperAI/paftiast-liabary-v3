import { useState, useEffect, useMemo } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  RefreshCw,
  Sun,
  Moon,
  LogOut,
  Check,
  X,
  Calendar as CalendarIcon,
  Inbox,
  Hash,
  Clock,
  CheckCircle2,
  Layers,
  Users,
  AlertCircle,
} from 'lucide-react';
import { format } from 'date-fns';

import { rooms, queue, admin } from '../lib/api';
import type { Room, TimeSlot, Booking } from '../types/api';
import type { ApiError } from '../types/common';

import Calendar from '../components/Calendar';
import TimeSlotGrid from '../components/TimeSlotGrid';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardAction, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { useAuth } from '../contexts/AuthContext';

const THEME_KEY = 'pafiast-theme';

type StatusKey = 'ACTIVE' | 'PENDING' | 'APPROVED' | 'REJECTED' | 'EXPIRED';

const statusStyles: Record<StatusKey, { badge: string; dot: string; border: string }> = {
  ACTIVE:    { badge: 'bg-success/10 text-success border-success/20',                 dot: 'bg-success',          border: 'border-l-success' },
  PENDING:   { badge: 'bg-warning/10 text-warning border-warning/20',                 dot: 'bg-warning',          border: 'border-l-warning' },
  APPROVED:  { badge: 'bg-info/10 text-info border-info/20',                          dot: 'bg-info',             border: 'border-l-info' },
  REJECTED:  { badge: 'bg-destructive/10 text-destructive border-destructive/20',     dot: 'bg-destructive',      border: 'border-l-destructive' },
  EXPIRED:   { badge: 'bg-muted text-muted-foreground border-border',                 dot: 'bg-muted-foreground', border: 'border-l-muted-foreground' },
};

const StatusPill = ({ status }: { status: StatusKey }) => {
  const s = statusStyles[status];
  return (
    <Badge
      variant="outline"
      className={cn('gap-1.5 text-[10px] font-semibold uppercase tracking-wider', s.badge)}
    >
      <span className={cn('size-1.5 rounded-full', s.dot)} aria-hidden="true" />
      {status}
    </Badge>
  );
};

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [activeTab, setActiveTab] = useState<'room1' | 'room2' | 'data'>('room1');
  const [queueModalOpen, setQueueModalOpen] = useState(false);
  const [selectedQueueSlot, setSelectedQueueSlot] =
    useState<{ roomId: string; timeSlot: TimeSlot; readOnly: boolean } | null>(null);

  // ── Theme ────────────────────────────────────────────────────────────
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    if (saved) return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // ── Data ──────────────────────────────────────────────────────────────
  const { data: roomsData, isLoading: roomsLoading, refetch: refetchRooms, isFetching: roomsFetching } = useQuery({
    queryKey: ['rooms'],
    queryFn: () => rooms.getAll(),
    staleTime: 5000,
    gcTime: 300000,
    refetchInterval: 10000,
  });

  const { data: queueData, refetch: refetchQueue, isFetching: queueFetching } = useQuery({
    queryKey: ['queue', selectedQueueSlot?.roomId, selectedQueueSlot?.timeSlot, selectedDate],
    queryFn: () => {
      if (!selectedQueueSlot || !selectedDate) return null;
      const dateStr = selectedDate.toISOString().split('T')[0];
      return queue.getStatus(selectedQueueSlot.roomId, dateStr, selectedQueueSlot.timeSlot);
    },
    enabled: !!selectedQueueSlot && !selectedQueueSlot.readOnly,
  });

  const { data: roomDetailsData, refetch: refetchRoomDetails, isFetching: detailsFetching } = useQuery({
    queryKey: ['room-details', selectedQueueSlot?.roomId],
    queryFn: () => (selectedQueueSlot ? rooms.getByIdWithBookings(selectedQueueSlot.roomId) : null),
    enabled: !!selectedQueueSlot && selectedQueueSlot.readOnly,
  });

  // ── Mutations ────────────────────────────────────────────────────────
  const approveMutation = useMutation({
    mutationFn: (bookingId: string) => admin.approveBooking(bookingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      queryClient.invalidateQueries({ queryKey: ['queue'] });
      refetchQueue();
      toast.success('Booking approved', { style: { fontFamily: 'JetBrains Mono' } });
    },
    onError: (error: ApiError) =>
      toast.error(error.response?.data?.message || 'Failed to approve booking'),
  });

  const rejectMutation = useMutation({
    mutationFn: (bookingId: string) => admin.rejectBooking(bookingId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
      queryClient.invalidateQueries({ queryKey: ['queue'] });
      refetchQueue();
      toast.success('Booking rejected', { style: { fontFamily: 'JetBrains Mono' } });
    },
    onError: (error: ApiError) =>
      toast.error(error.response?.data?.message || 'Failed to reject booking'),
  });

  // ── Derived ───────────────────────────────────────────────────────────
  const filteredRooms = useMemo(() => {
    if (!roomsData) return [];
    if (!selectedDate) return roomsData;
    return roomsData.filter(
      (room: Room) => new Date(room.date).toDateString() === selectedDate.toDateString(),
    );
  }, [roomsData, selectedDate]);

  const stats = useMemo(() => {
    const active = filteredRooms.filter((r: Room) => r.status === 'ACTIVE').length;
    const pending = filteredRooms.filter((r: Room) => r.status === 'PENDING').length;
    const approved = filteredRooms.filter((r: Room) => r.status === 'APPROVED').length;
    return { active, pending, approved, total: filteredRooms.length };
  }, [filteredRooms]);

  const room1Slots = filteredRooms.filter((r: Room) => r.roomNumber === 1);
  const room2Slots = filteredRooms.filter((r: Room) => r.roomNumber === 2);

  const handleQueueView = (roomId: string, timeSlot: TimeSlot) => {
    const room = roomsData?.find((r: Room) => r.id === roomId);
    const isApproved = room?.status === 'APPROVED';
    setSelectedQueueSlot({ roomId, timeSlot, readOnly: isApproved || false });
    setQueueModalOpen(true);
    if (isApproved) refetchRoomDetails();
    else refetchQueue();
  };

  const handleCloseModal = (open: boolean) => {
    setQueueModalOpen(open);
    if (!open) setSelectedQueueSlot(null);
  };

  const queueItems: Booking[] = queueData?.data?.queue ?? [];
  const approvedBookings: Booking[] = roomDetailsData?.data?.room?.bookings ?? [];

  const isRefreshing =
    roomsFetching || queueFetching || detailsFetching ||
    approveMutation.isPending || rejectMutation.isPending;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ═══════ Top bar — compact, terminal-style ═══════ */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="flex size-7 items-center justify-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground">
              P
            </div>
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-[13px] font-semibold tracking-tight">PAF-IAST</span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                Library / Admin
              </span>
            </div>
          </div>

          <Separator orientation="vertical" className="hidden h-5 md:block" />

          <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
            <Hash className="size-3" aria-hidden="true" />
            {user?.registrationNo ?? 'unknown'}
          </span>

          <div className="flex-1" />

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => refetchRooms()}
            disabled={isRefreshing}
            aria-label="Refresh rooms"
          >
            <RefreshCw className={cn('size-3.5', isRefreshing && 'animate-spin')} aria-hidden="true" />
            <span className="hidden font-mono sm:inline">refresh</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={logout}
            aria-label="Sign out"
            className="text-muted-foreground"
          >
            <LogOut className="size-3.5" aria-hidden="true" />
            <span className="hidden font-mono sm:inline">sign out</span>
          </Button>
        </div>
      </header>

      {/* ═══════ Page body ═══════ */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6" role="main">
        {/* Page title */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-5 mb-6 border-b border-border">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight">Operations</h1>
              <Badge variant="secondary" className="uppercase tracking-wider">
                admin
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {selectedDate
                ? `Managing bookings for ${format(selectedDate, 'EEE, MMM d, yyyy')}`
                : 'Select a date from the calendar to manage room bookings.'}
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-success" />
              polling · 10s
            </span>
          </div>
        </div>

        {/* ═══════ Stat strip ═══════ */}
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCell
            label="Total slots"
            value={stats.total}
            icon={Layers}
            hint={selectedDate ? 'today' : 'all dates'}
          />
          <StatCell
            label="Available"
            value={stats.active}
            icon={CalendarIcon}
            tone="success"
            hint="ready"
          />
          <StatCell
            label="Pending"
            value={stats.pending}
            icon={Clock}
            tone="warning"
            hint="awaiting review"
          />
          <StatCell
            label="Approved"
            value={stats.approved}
            icon={CheckCircle2}
            tone="info"
            hint="fully booked"
          />
        </div>

        {/* ═══════ Two-column workspace ═══════ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left rail: calendar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    pick date
                  </span>
                </div>
              </div>
              <div className="p-4">
                <Calendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
              </div>
            </div>
          </aside>

          {/* Main: rooms */}
          <div className="flex flex-col gap-6 lg:col-span-8 xl:col-span-9">
            {!selectedDate ? (
              <Empty className="border border-dashed border-border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <CalendarIcon aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>No date selected</EmptyTitle>
                  <EmptyDescription>
                    Pick a working day from the calendar on the left to see its rooms and queue.
                  </EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : roomsLoading && !roomsData ? (
              <div className="overflow-hidden rounded-lg border border-border bg-card">
                <div className="border-b border-border px-4 py-3">
                  <Skeleton className="h-3 w-32" />
                </div>
                <div className="flex flex-col gap-3 p-4" aria-busy="true">
                  {[0, 1, 2, 3].map((i) => (
                    <Skeleton key={i} className="h-16 rounded-md" />
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                      rooms
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {filteredRooms.length} slots
                    </span>
                  </div>
                </div>

                <Tabs
                  value={activeTab}
                  onValueChange={(v) => setActiveTab(v as typeof activeTab)}
                  className="w-full"
                >
                  <div className="border-b border-border px-4 pt-3">
                    <TabsList className="w-full sm:w-auto">
                      <TabsTrigger value="room1">
                        Room 1
                        <span className="ml-1.5 inline-flex items-center justify-center rounded bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {room1Slots.length}
                        </span>
                      </TabsTrigger>
                      <TabsTrigger value="room2">
                        Room 2
                        <span className="ml-1.5 inline-flex items-center justify-center rounded bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                          {room2Slots.length}
                        </span>
                      </TabsTrigger>
                      <TabsTrigger value="data">Data</TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="room1" className="p-4 mt-0">
                    <TimeSlotGrid
                      rooms={room1Slots}
                      selectedRoom={1}
                      role="admin"
                      onQueueView={handleQueueView}
                    />
                  </TabsContent>

                  <TabsContent value="room2" className="p-4 mt-0">
                    <TimeSlotGrid
                      rooms={room2Slots}
                      selectedRoom={2}
                      role="admin"
                      onQueueView={handleQueueView}
                    />
                  </TabsContent>

                  <TabsContent value="data" className="mt-0 p-4">
                    <Empty className="border border-dashed border-border">
                      <EmptyHeader>
                        <EmptyMedia variant="icon">
                          <Layers aria-hidden="true" />
                        </EmptyMedia>
                        <EmptyTitle>Data management</EmptyTitle>
                        <EmptyDescription>
                          Export reports, view analytics, and manage system data.
                        </EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* ═══════ Queue / Approved Modal — terminal-style ═══════ */}
      <Dialog open={queueModalOpen} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-[min(960px,95vw)] max-h-[90vh] p-0 overflow-hidden gap-0 bg-background">
          <DialogHeader className="flex flex-row items-center justify-between gap-3 border-b border-border px-5 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                {selectedQueueSlot?.readOnly ? (
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                ) : (
                  <Clock className="size-3.5" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <DialogTitle className="text-sm font-semibold">
                  {selectedQueueSlot?.readOnly ? 'Approved bookings' : 'Pending queue'}
                </DialogTitle>
                {selectedQueueSlot && (
                  <DialogDescription className="mt-0.5 truncate font-mono text-[11px]">
                    {format(selectedDate ?? new Date(), 'yyyy-MM-dd')} · {selectedQueueSlot.timeSlot}
                  </DialogDescription>
                )}
              </div>
            </div>
            {selectedQueueSlot?.readOnly ? (
              <StatusPill status="APPROVED" />
            ) : (
              <StatusPill status="PENDING" />
            )}
          </DialogHeader>

          <div
            className="px-5 py-4 overflow-y-auto scrollbar-thin"
            style={{ maxHeight: 'calc(90vh - 72px)' }}
          >
            {selectedQueueSlot?.readOnly ? (
              approvedBookings.length === 0 ? (
                <Empty className="border border-dashed border-border">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Inbox aria-hidden="true" />
                    </EmptyMedia>
                    <EmptyTitle>No approved bookings</EmptyTitle>
                    <EmptyDescription>This slot has no approved bookings yet.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              ) : (
                <ul className="flex flex-col gap-3">
                  {approvedBookings.map((b, idx) => (
                    <li key={b.id}>
                      <BookingRow
                        booking={b}
                        position={idx + 1}
                        status="APPROVED"
                        readOnly
                      />
                    </li>
                  ))}
                </ul>
              )
            ) : queueItems.length === 0 ? (
              <Empty className="border border-dashed border-border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Inbox aria-hidden="true" />
                  </EmptyMedia>
                  <EmptyTitle>Queue empty</EmptyTitle>
                  <EmptyDescription>No students are waiting to book this slot.</EmptyDescription>
                </EmptyHeader>
              </Empty>
            ) : (
              <ul className="flex flex-col gap-3">
                {queueItems.map((b, idx) => (
                  <li key={b.id}>
                    <BookingRow
                      booking={b}
                      position={idx + 1}
                      status="PENDING"
                      onApprove={(id) => approveMutation.mutate(id)}
                      onReject={(id) => rejectMutation.mutate(id)}
                      busy={approveMutation.isPending || rejectMutation.isPending}
                      pendingId={
                        approveMutation.isPending
                          ? approveMutation.variables
                          : rejectMutation.isPending
                          ? rejectMutation.variables
                          : undefined
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ─── Stat cell (Firecrawl-style horizontal stat strip) ─────────────────
type Tone = 'neutral' | 'success' | 'warning' | 'info';

const StatCell = ({
  label,
  value,
  icon: Icon,
  tone = 'neutral',
  hint,
}: {
  label: string;
  value: number;
  icon: typeof Layers;
  tone?: Tone;
  hint?: string;
}) => {
  const accent = {
    neutral: 'text-muted-foreground',
    success: 'text-success',
    warning: 'text-warning',
    info: 'text-info',
  }[tone];

  return (
    <Card size="sm">
      <CardHeader>
        <span className="text-sm text-muted-foreground">{label}</span>
        <CardAction>
          <Icon className={cn('size-4', accent)} aria-hidden="true" />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tabular-nums tracking-tight">{value}</div>
        {hint && <div className="text-xs text-muted-foreground">{hint}</div>}
      </CardContent>
    </Card>
  );
};

// ─── Booking row (compact, mono accents) ──────────────────────────────
const BookingRow = ({
  booking,
  position,
  status,
  readOnly = false,
  onApprove,
  onReject,
  busy,
  pendingId,
}: {
  booking: Booking;
  position: number;
  status: StatusKey;
  readOnly?: boolean;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  busy?: boolean;
  pendingId?: string | undefined;
}) => {
  const regNo = booking.student?.registrationNo ?? booking.registrationNo ?? '—';
  const s = statusStyles[status];
  const isThisBusy = busy && pendingId === booking.id;

  return (
    <Card size="sm" className={cn('overflow-hidden border-l-2', s.border)}>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
            #{(position).toString().padStart(2, '0')}
          </span>
          <StatusPill status={status} />
          <span className="hidden text-xs text-muted-foreground sm:inline">
            · {regNo}
          </span>
        </div>
        {!readOnly && status === 'PENDING' && (
          <span className="text-xs text-muted-foreground">
            queue {position}/5
          </span>
        )}
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-x-4 gap-y-2 text-xs md:grid-cols-3">
        <Field label="applicant" value={booking.applicantName} mono />
        <Field label="semester" value={booking.applicantSemester} mono />
        {!readOnly && <Field label="phone" value={booking.applicantPhone} mono />}
        {!readOnly && <Field label="email" value={booking.applicantEmail} mono />}
      </CardContent>

      {booking.members && booking.members.length > 0 && (
        <CardContent className="gap-1.5">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Users className="size-3" aria-hidden="true" />
            <span>members · {booking.members.length}</span>
          </div>
          <ul className="flex flex-col gap-1">
            {booking.members.map((m, i) => (
              <li
                key={m.id ?? i}
                className="flex items-center justify-between gap-3 text-xs"
              >
                <span className="truncate">{m.name}</span>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {m.registrationNo}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      )}

      {!readOnly && status === 'PENDING' && (onApprove || onReject) && (
        <CardFooter className="justify-end gap-2 border-t">
          {onReject && (
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => onReject(booking.id)}
              disabled={busy}
              className={cn(isThisBusy && 'opacity-50')}
            >
              <X className="size-3" aria-hidden="true" />
              <span className="font-mono">reject</span>
            </Button>
          )}
          {onApprove && (
            <Button
              type="button"
              variant="default"
              size="sm"
              onClick={() => onApprove(booking.id)}
              disabled={busy}
              className={cn(isThisBusy && 'opacity-50')}
            >
              <Check className="size-3" aria-hidden="true" />
              <span className="font-mono">approve</span>
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
};

// ─── Inline field row ──────────────────────────────────────────────────
const Field = ({ label, value, mono = false }: { label: string; value?: string | null; mono?: boolean }) => (
  <div className="flex min-w-0 flex-col gap-1">
    <Label className="text-muted-foreground">{label}</Label>
    <p className={cn('truncate text-sm font-medium text-foreground', mono && 'font-mono')}>
      {value || <span className="text-muted-foreground">—</span>}
    </p>
  </div>
);

// Suppress unused warnings for icons we keep available for future use.
void AlertCircle;

export default AdminDashboard;
