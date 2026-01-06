import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Calendar, User, Home, CreditCard, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/common/Badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card } from '@/components/ui/card';
import { Reservation, getChannelLabel, getStatusColor, getPaymentStatusColor } from '@/data/reservationData';
import { workingSupabaseService } from '@/lib/workingSupabaseService';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const Reservations: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [channelFilter, setChannelFilter] = useState<string>('all');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch reservations from API
  useEffect(() => {
    const fetchReservations = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await workingSupabaseService.getReservations();
        
        if (result.success && result.reservations) {
          setReservations(result.reservations);
        } else {
          setError(result.error || 'Failed to fetch reservations');
        }
      } catch (err) {
        console.error('Error fetching reservations:', err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const filteredReservations = reservations.filter(reservation => {
    const matchesSearch = 
      reservation.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.reservationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      reservation.propertyName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    const matchesChannel = channelFilter === 'all' || reservation.channel === channelFilter;

    return matchesSearch && matchesStatus && matchesChannel;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <div className="px-3 sm:px-6 py-4 sm:py-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12 text-danger">
              <p>Error loading reservations: {error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="px-3 sm:px-6 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-col gap-3 mb-4 sm:mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by guest, ID, or property..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="flex-1 sm:w-[180px] sm:flex-none">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="inquiry">Inquiry</SelectItem>
                  <SelectItem value="reserved">Reserved</SelectItem>
                </SelectContent>
              </Select>
              <Select value={channelFilter} onValueChange={setChannelFilter}>
                <SelectTrigger className="flex-1 sm:w-[180px] sm:flex-none">
                  <SelectValue placeholder="Channel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Channels</SelectItem>
                  <SelectItem value="airbnb">Airbnb</SelectItem>
                  <SelectItem value="booking">Booking.com</SelectItem>
                  <SelectItem value="vrbo">VRBO</SelectItem>
                  <SelectItem value="direct">Direct</SelectItem>
                  <SelectItem value="expedia">Expedia</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="sm:hidden space-y-3">
            {filteredReservations.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No reservations found
              </div>
            ) : (
              filteredReservations.map((reservation) => (
                <Card 
                  key={reservation.id}
                  className="p-3 cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => navigate(`/reservations/${reservation.id}`)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-foreground truncate">{reservation.guestName}</p>
                      <p className="text-xs text-muted-foreground">{reservation.reservationId}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Home className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{reservation.propertyName}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Calendar className="w-3 h-3 flex-shrink-0" />
                    <span>{reservation.checkIn} → {reservation.checkOut}</span>
                    <span className="text-muted-foreground">({reservation.nights}n)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <Badge variant="default" className={`${getStatusColor(reservation.status)} text-xs`}>
                        {reservation.status}
                      </Badge>
                      <Badge variant="default" className={`${getPaymentStatusColor(reservation.paymentStatus)} text-xs`}>
                        {reservation.paymentStatus.replace('_', ' ')}
                      </Badge>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      {reservation.currency} {reservation.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </Card>
              ))
            )}
          </div>

          {/* Desktop Table View */}
          <div className="hidden sm:block bg-card rounded-lg border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reservation ID</TableHead>
                    <TableHead>Guest</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Check-in</TableHead>
                    <TableHead>Check-out</TableHead>
                    <TableHead>Nights</TableHead>
                    <TableHead>Channel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReservations.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} className="text-center py-12 text-muted-foreground">
                        No reservations found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredReservations.map((reservation) => (
                      <TableRow
                        key={reservation.id}
                        className="cursor-pointer hover:bg-muted/50"
                        onClick={() => navigate(`/reservations/${reservation.id}`)}
                      >
                        <TableCell className="font-medium">{reservation.reservationId}</TableCell>
                        <TableCell>{reservation.guestName}</TableCell>
                        <TableCell>{reservation.propertyName}</TableCell>
                        <TableCell>{reservation.checkIn}</TableCell>
                        <TableCell>{reservation.checkOut}</TableCell>
                        <TableCell>{reservation.nights}</TableCell>
                        <TableCell>{getChannelLabel(reservation.channel)}</TableCell>
                        <TableCell>
                          <Badge variant="default" className={getStatusColor(reservation.status)}>
                            {reservation.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="default" className={getPaymentStatusColor(reservation.paymentStatus)}>
                            {reservation.paymentStatus.replace('_', ' ')}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          {reservation.currency} {reservation.totalAmount.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Summary */}
          <div className="mt-4 text-xs sm:text-sm text-muted-foreground">
            Showing {filteredReservations.length} of {reservations.length} reservations
          </div>
        </div>
      </div>
    </div>
  );
};