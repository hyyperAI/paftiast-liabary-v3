import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

interface SuccessDialogProps {
  isOpen: boolean;
  onClose: () => void;
  roomNumber: number;
  date: Date;
  timeSlot: string;
  queuePosition: number;
}

const SuccessDialog = ({
  isOpen,
  onClose,
  roomNumber,
  date,
  timeSlot,
  queuePosition,
}: SuccessDialogProps) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <div className="flex flex-col gap-4 py-4 text-center">
          <DialogHeader className="items-center gap-4">
            <div className="flex justify-center">
              <CheckCircle className="size-16 text-green-500" />
            </div>

            <DialogTitle className="text-2xl font-bold text-foreground">
              ✓ SUCCESS! Request Submitted
            </DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-2 rounded-lg bg-muted p-4">
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold">Room:</span> {roomNumber} |{' '}
              <span className="font-semibold">Date:</span> {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} |{' '}
              <span className="font-semibold">Time:</span> {timeSlot}
            </div>
            <div className="text-sm text-muted-foreground">
              <span className="font-semibold">Queue Position:</span> {queuePosition}/5 |{' '}
              <span className="font-semibold">Status:</span>{' '}
              <span className="text-yellow-600 font-medium">PENDING</span>
            </div>
          </div>

          <div className="mt-2">
            <Button onClick={onClose} className="w-full">
              OK
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SuccessDialog;
