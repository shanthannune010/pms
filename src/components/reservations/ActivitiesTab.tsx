import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { Clock } from 'lucide-react';
import { format } from 'date-fns';

interface ActivitiesTabProps {
  reservation: Reservation;
}

export const ActivitiesTab: React.FC<ActivitiesTabProps> = ({ reservation }) => {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h3 className="font-semibold mb-4">Activity Log</h3>
        <div className="space-y-3">
          {reservation.activityLog.length === 0 ? (
            <p className="text-sm text-muted-foreground">No activities recorded</p>
          ) : (
            reservation.activityLog.map((activity) => (
              <div key={activity.id} className="flex gap-3 pb-3 border-b last:border-0">
                <Clock className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.description}</p>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                    <span className="capitalize">{activity.eventType.replace('_', ' ')}</span>
                    <span>•</span>
                    <span>{format(new Date(activity.timestamp), 'MMM dd, yyyy HH:mm')}</span>
                    <span>•</span>
                    <span>{activity.source}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

