import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { Calendar, Users, DollarSign, CreditCard, FileText } from 'lucide-react';

interface SummaryTabProps {
  reservation: Reservation;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ reservation }) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Stay Details
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Check-in:</span>
              <span className="font-medium">{reservation.checkIn} at {reservation.checkInTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Check-out:</span>
              <span className="font-medium">{reservation.checkOut} at {reservation.checkOutTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Nights:</span>
              <span className="font-medium">{reservation.nights}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium capitalize">{reservation.stayStatus.replace('_', ' ')}</span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Guests
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Adults:</span>
              <span className="font-medium">{reservation.guests.adults}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Children:</span>
              <span className="font-medium">{reservation.guests.children}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Infants:</span>
              <span className="font-medium">{reservation.guests.infants}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pets:</span>
              <span className="font-medium">{reservation.guests.pets}</span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Financial Summary
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount:</span>
              <span className="font-medium">{reservation.currency} {reservation.totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Paid Amount:</span>
              <span className="font-medium">{reservation.currency} {reservation.paidAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Balance Due:</span>
              <span className="font-medium">{reservation.currency} {reservation.balanceDue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payout:</span>
              <span className="font-medium">{reservation.currency} {reservation.payout.toLocaleString()}</span>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Additional Info
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Cancellation Policy:</span>
              <span className="font-medium capitalize">{reservation.cancellationPolicy}</span>
            </div>
            {reservation.mealPlan && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Meal Plan:</span>
                <span className="font-medium">{reservation.mealPlan}</span>
              </div>
            )}
            {reservation.specialRequests && (
              <div>
                <span className="text-muted-foreground">Special Requests:</span>
                <p className="font-medium mt-1">{reservation.specialRequests}</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

