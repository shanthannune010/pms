import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, CreditCard, Hash, User, Home, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getChannelLabel, getStatusColor, getPaymentStatusColor, Reservation } from '@/data/reservationData';
import { workingSupabaseService } from '@/lib/workingSupabaseService';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Badge } from '@/components/common/Badge';
import { SummaryTab } from '@/components/reservations/SummaryTab';
import { GuestInfoTab } from '@/components/reservations/GuestInfoTab';
import { ActivitiesTab } from '@/components/reservations/ActivitiesTab';
import { NotesTab } from '@/components/reservations/NotesTab';
import { PaymentsTab } from '@/components/reservations/PaymentsTab';
import { InboxTab } from '@/components/reservations/InboxTab';
import { Card } from '@/components/ui/card';

export const ReservationDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('summary');
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchReservation = async () => {
      if (!id) {
        setError('No reservation ID provided');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result = await workingSupabaseService.getReservationById(id);
        
        if (result.success && result.reservation) {
          setReservation(result.reservation as Reservation);
        } else {
          setError(result.error || 'Failed to fetch reservation');
        }
      } catch (err) {
        console.error('Error fetching reservation:', err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchReservation();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !reservation) {
    return (
      <div className="p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <Button variant="ghost" onClick={() => navigate('/reservations')} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Reservations
          </Button>
          <div className="text-center py-12">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Reservation not found</h2>
            <p className="text-muted-foreground">{error || "The reservation you're looking for doesn't exist."}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-8 overflow-x-hidden">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border overflow-hidden">
        <div className="px-3 sm:px-6 py-3 w-full max-w-full">
          {/* Mobile Back Button */}
          <div className="flex sm:hidden items-center gap-2 mb-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/reservations')} className="px-2">
              <ArrowLeft className="w-4 h-4 mr-1" />
              <span className="text-sm">Back</span>
            </Button>
          </div>
          
          {/* Desktop Back Button */}
          <Button variant="ghost" size="sm" onClick={() => navigate('/reservations')} className="hidden sm:flex mb-3">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Reservations
          </Button>
          
          {/* Mobile Header */}
          <div className="sm:hidden">
            <div className="flex items-center justify-between mb-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Hash className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm font-semibold text-foreground truncate">{reservation.reservationId}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                  <span className="text-sm text-foreground">{reservation.guestName}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5 mb-3">
              <Badge variant="default" className={`${getStatusColor(reservation.status)} text-xs`}>
                {reservation.status}
              </Badge>
              <Badge variant="default" className={`${getPaymentStatusColor(reservation.paymentStatus)} text-xs`}>
                {reservation.paymentStatus.replace('_', ' ')}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Property</p>
                <p className="text-xs font-medium text-foreground truncate">{reservation.propertyName}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Channel</p>
                <p className="text-xs font-medium text-foreground">{getChannelLabel(reservation.channel)}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Check-in</p>
                <p className="text-xs font-medium text-foreground">{reservation.checkIn}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Check-out</p>
                <p className="text-xs font-medium text-foreground">{reservation.checkOut}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Nights</p>
                <p className="text-xs font-medium text-foreground">{reservation.nights}</p>
              </div>
              <div className="p-2 rounded-md bg-muted/50">
                <p className="text-xs text-muted-foreground mb-0.5">Paid</p>
                <p className="text-xs font-medium text-foreground">{reservation.currency} {reservation.paidAmount.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          {/* Desktop Header */}
          <Card className="hidden sm:block p-4 mb-4 bg-card">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-muted-foreground" />
                  <span className="font-semibold text-foreground">{reservation.reservationId}</span>
                </div>
                <div className="w-px h-4 bg-border" />
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-muted-foreground" />
                  <span className="text-foreground">{reservation.guestName}</span>
                </div>
                <div className="flex items-center gap-2 ml-auto">
                  <Badge variant="default" className={getStatusColor(reservation.status)}>
                    {reservation.status}
                  </Badge>
                  <Badge variant="default" className={getPaymentStatusColor(reservation.paymentStatus)}>
                    {reservation.paymentStatus.replace('_', ' ')}
                  </Badge>
                </div>
              </div>

              <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 text-sm">
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <Home className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Property</p>
                    <p className="font-medium text-foreground truncate">{reservation.propertyName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Channel</p>
                    <p className="font-medium text-foreground">{getChannelLabel(reservation.channel)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <Calendar className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Check-in</p>
                    <p className="font-medium text-foreground">{reservation.checkIn}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <Calendar className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Check-out</p>
                    <p className="font-medium text-foreground">{reservation.checkOut}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <Clock className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Nights</p>
                    <p className="font-medium text-foreground">{reservation.nights}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 p-2 rounded-md bg-muted/50">
                  <CreditCard className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Paid</p>
                    <p className="font-medium text-foreground">{reservation.currency} {reservation.paidAmount.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Tabs Navigation */}
          <div className="-mx-3 sm:mx-0">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start overflow-x-auto px-3 sm:px-0 gap-0.5 sm:gap-1">
                <TabsTrigger value="summary" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Summary</TabsTrigger>
                <TabsTrigger value="guest-info" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Guest</TabsTrigger>
                <TabsTrigger value="activities" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Activity</TabsTrigger>
                <TabsTrigger value="notes" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Notes</TabsTrigger>
                <TabsTrigger value="payments" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Payments</TabsTrigger>
                <TabsTrigger value="inbox" className="text-[11px] sm:text-sm px-2 sm:px-3 shrink-0">Inbox</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-3 sm:px-6 py-4 overflow-x-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsContent value="summary" className="mt-0">
            <SummaryTab reservation={reservation} />
          </TabsContent>
          <TabsContent value="guest-info" className="mt-0">
            <GuestInfoTab reservation={reservation} />
          </TabsContent>
          <TabsContent value="activities" className="mt-0">
            <ActivitiesTab reservation={reservation} />
          </TabsContent>
          <TabsContent value="notes" className="mt-0">
            <NotesTab reservation={reservation} />
          </TabsContent>
          <TabsContent value="payments" className="mt-0">
            <PaymentsTab reservation={reservation} />
          </TabsContent>
          <TabsContent value="inbox" className="mt-0">
            <InboxTab reservation={reservation} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

