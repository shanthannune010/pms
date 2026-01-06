import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { Mail } from 'lucide-react';

interface InboxTabProps {
  reservation: Reservation;
}

export const InboxTab: React.FC<InboxTabProps> = ({ reservation }) => {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <Mail className="w-4 h-4" />
          Inbox Messages
        </h3>
        <div className="text-sm text-muted-foreground">
          <p>Inbox Date: {reservation.inboxDate}</p>
          <p className="mt-2">Inbox functionality coming soon...</p>
        </div>
      </Card>
    </div>
  );
};

