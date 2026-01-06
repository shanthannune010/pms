import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { FileText } from 'lucide-react';

interface NotesTabProps {
  reservation: Reservation;
}

export const NotesTab: React.FC<NotesTabProps> = ({ reservation }) => {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Reservation Notes
        </h3>
        {reservation.notes ? (
          <p className="text-sm whitespace-pre-wrap">{reservation.notes}</p>
        ) : (
          <p className="text-sm text-muted-foreground">No notes available</p>
        )}
      </Card>

      {reservation.extraInformation && (
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Extra Information</h3>
          <p className="text-sm whitespace-pre-wrap">{reservation.extraInformation}</p>
        </Card>
      )}
    </div>
  );
};

