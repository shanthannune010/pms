import React from 'react';
import { Reservation } from '@/data/reservationData';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/common/Badge';
import { CreditCard, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

interface PaymentsTabProps {
  reservation: Reservation;
}

export const PaymentsTab: React.FC<PaymentsTabProps> = ({ reservation }) => {
  return (
    <div className="space-y-4">
      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4" />
          Payment Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Total Amount:</span>
            <p className="font-semibold text-lg">{reservation.currency} {reservation.totalAmount.toLocaleString()}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Paid Amount:</span>
            <p className="font-semibold text-lg text-success">{reservation.currency} {reservation.paidAmount.toLocaleString()}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Balance Due:</span>
            <p className="font-semibold text-lg text-warning">{reservation.currency} {reservation.balanceDue.toLocaleString()}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Payment History
        </h3>
        <div className="space-y-3">
          {reservation.payments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No payments recorded</p>
          ) : (
            reservation.payments.map((payment) => (
              <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{payment.method}</span>
                    <Badge 
                      variant="default" 
                      className={
                        payment.status === 'approved' ? 'bg-success text-success-foreground' :
                        payment.status === 'pending' ? 'bg-warning text-warning-foreground' :
                        'bg-danger text-danger-foreground'
                      }
                    >
                      {payment.status}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {format(new Date(payment.date), 'MMM dd, yyyy')}
                    {payment.platform && ` • ${payment.platform}`}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{reservation.currency} {payment.amount.toLocaleString()}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      <Card className="p-4">
        <h3 className="font-semibold mb-4">Folio Items</h3>
        <div className="space-y-2">
          {reservation.folioItems.length === 0 ? (
            <p className="text-sm text-muted-foreground">No folio items</p>
          ) : (
            reservation.folioItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-2 border rounded text-sm">
                <div>
                  <p className="font-medium">{item.category}</p>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </div>
                <p className={`font-medium ${item.type === 'credit' ? 'text-success' : ''}`}>
                  {item.type === 'credit' ? '-' : '+'}{reservation.currency} {Math.abs(item.amount).toLocaleString()}
                </p>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
};

