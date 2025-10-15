import React, { useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PublishSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyName: string;
}

export const PublishSuccessModal: React.FC<PublishSuccessModalProps> = ({
  isOpen,
  onClose,
  propertyName,
}) => {
  useEffect(() => {
    if (isOpen) {
      // Trigger confetti celebration
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          clearInterval(interval);
          return;
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md text-center">
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <div className="relative">
            <CheckCircle className="w-24 h-24 text-success animate-scale-in" />
            <PartyPopper className="w-12 h-12 text-primary absolute -top-2 -right-2 animate-bounce" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-foreground">Congratulations! 🎉</h2>
            <p className="text-lg text-muted-foreground">
              Your property <span className="font-semibold text-foreground">{propertyName}</span> has been successfully published!
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 w-full space-y-2">
            <p className="text-sm text-foreground">What's next?</p>
            <ul className="text-sm text-muted-foreground space-y-1 text-left">
              <li>✓ Property is now live and visible</li>
              <li>✓ Ready to receive bookings</li>
              <li>✓ You can edit details anytime</li>
            </ul>
          </div>

          <Button onClick={onClose} size="lg" className="w-full mt-4">
            View Property Details
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
