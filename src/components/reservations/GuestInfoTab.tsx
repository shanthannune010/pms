import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { User, Mail, Phone, MapPin, Calendar, Plane } from 'lucide-react';

interface GuestInfoTabProps {
  reservation: Reservation;
}

export const GuestInfoTab: React.FC<GuestInfoTabProps> = ({ reservation }) => {
  const { guestInfo, travelInfo } = reservation;

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <User className="w-4 h-4" />
          Personal Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Full Name:</span>
            <p className="font-medium">{guestInfo.firstName} {guestInfo.lastName}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Email:</span>
            <p className="font-medium flex items-center gap-1">
              <Mail className="w-3 h-3" />
              {guestInfo.email}
            </p>
          </div>
          <div>
            <span className="text-muted-foreground">Phone:</span>
            <p className="font-medium flex items-center gap-1">
              <Phone className="w-3 h-3" />
              {guestInfo.phone}
            </p>
          </div>
          {guestInfo.birthday && (
            <div>
              <span className="text-muted-foreground">Birthday:</span>
              <p className="font-medium flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {guestInfo.birthday}
              </p>
            </div>
          )}
          {guestInfo.preferredLanguage && (
            <div>
              <span className="text-muted-foreground">Preferred Language:</span>
              <p className="font-medium">{guestInfo.preferredLanguage}</p>
            </div>
          )}
        </div>
      </Card>

      {guestInfo.street && (
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Address
          </h3>
          <div className="text-sm">
            <p className="font-medium">
              {guestInfo.street}
              {guestInfo.city && `, ${guestInfo.city}`}
              {guestInfo.state && `, ${guestInfo.state}`}
              {guestInfo.zipCode && ` ${guestInfo.zipCode}`}
              {guestInfo.country && `, ${guestInfo.country}`}
            </p>
          </div>
        </Card>
      )}

      {travelInfo && (
        <Card className="p-4">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Plane className="w-4 h-4" />
            Travel Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {travelInfo.transportMethod && (
              <div>
                <span className="text-muted-foreground">Transport Method:</span>
                <p className="font-medium capitalize">{travelInfo.transportMethod.replace('_', ' ')}</p>
              </div>
            )}
            {travelInfo.flightNumber && (
              <div>
                <span className="text-muted-foreground">Flight Number:</span>
                <p className="font-medium">{travelInfo.flightNumber}</p>
              </div>
            )}
            {travelInfo.reasonOfVisit && (
              <div>
                <span className="text-muted-foreground">Reason of Visit:</span>
                <p className="font-medium capitalize">{travelInfo.reasonOfVisit}</p>
              </div>
            )}
          </div>
        </Card>
      )}

      {guestInfo.notes && (
        <Card className="p-4">
          <h3 className="font-semibold mb-4">Notes</h3>
          <p className="text-sm">{guestInfo.notes}</p>
        </Card>
      )}
    </div>
  );
};

