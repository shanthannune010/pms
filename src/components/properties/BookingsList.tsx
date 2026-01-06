import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/common/Badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Search, Filter, ChevronDown, Calendar as CalendarIcon, SlidersHorizontal } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { workingSupabaseService } from '@/lib/workingSupabaseService';

interface Booking {
  id: string;
  title: string;
  propertyName: string;
  guestName: string;
  status: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  amount: number;
  paymentStatus: string;
  channel: string;
  thumbnail: string;
}

const statusOptions = [
  'Pending host confirmation',
  'Confirmed',
  'Cancelled',
  'Completed',
  'Expired hold',
  'Expired host confirmation',
  'Hold',
  'Pending payment',
  'Rejected by host',
  'Voided by customer',
  'Relocated',
];

const paymentStatusOptions = ['Unpaid', 'Paid', 'Partial paid', 'Refunded'];
const securityDepositOptions = ['Pending', 'Failed', 'Authorized', 'Captured', 'Refunded', 'Released'];
const channelOptions = ['Airbnb', 'Booking.com', 'VRBO', 'Direct', 'Expedia'];
const operatorOptions = ['=', '!=', '>', '>=', '<', '<='];
const externalIdOperators = ['Equals', 'Not equals', 'Contains', 'Not contains'];

const getStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    pending_host_confirmation: 'bg-blue-500',
    confirmed: 'bg-green-500',
    cancelled: 'bg-red-500',
    completed: 'bg-gray-500',
    hold: 'bg-yellow-500',
    pending_payment: 'bg-orange-500',
    rejected_by_host: 'bg-red-600',
  };
  return colors[status] || 'bg-gray-400';
};

const getStatusLabel = (status: string) => {
  return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const getPaymentStatusColor = (status: string) => {
  const colors: Record<string, string> = {
    unpaid: 'bg-danger text-danger-foreground',
    paid: 'bg-success text-success-foreground',
    partial_paid: 'bg-warning text-warning-foreground',
    refunded: 'bg-secondary text-secondary-foreground',
  };
  return colors[status] || 'bg-muted text-muted-foreground';
};

interface BookingsListProps {
  propertyId?: string;
}

export const BookingsList: React.FC<BookingsListProps> = ({ propertyId }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedPaymentStatuses, setSelectedPaymentStatuses] = useState<string[]>([]);
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [checkInOperator, setCheckInOperator] = useState('=');
  const [checkInDate, setCheckInDate] = useState<Date | undefined>();
  const [sortBy, setSortBy] = useState('arrival_asc');
  const [allFiltersOpen, setAllFiltersOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // All Filters sidebar states
  const [filterStatus, setFilterStatus] = useState<string[]>([]);
  const [filterPaymentStatus, setFilterPaymentStatus] = useState<string[]>([]);
  const [filterSecurityDeposit, setFilterSecurityDeposit] = useState<string[]>([]);
  const [filterTotalOperator, setFilterTotalOperator] = useState('=');
  const [filterTotalValue, setFilterTotalValue] = useState('');
  const [filterChannel, setFilterChannel] = useState<string[]>([]);
  const [filterCheckInOperator, setFilterCheckInOperator] = useState('=');
  const [filterCheckInDate, setFilterCheckInDate] = useState<Date | undefined>();
  const [filterExternalIdOperator, setFilterExternalIdOperator] = useState('Equals');
  const [filterExternalIdValue, setFilterExternalIdValue] = useState('');

  // Fetch bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await workingSupabaseService.getBookings(propertyId);
        
        if (result.success && result.bookings) {
          setBookings(result.bookings);
        } else {
          setError(result.error || 'Failed to fetch bookings');
        }
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [propertyId]);

  const FilterCheckboxGroup = ({ 
    options, 
    selected, 
    onChange 
  }: { 
    options: string[]; 
    selected: string[]; 
    onChange: (values: string[]) => void;
  }) => (
    <div className="space-y-2">
      {options.map((option) => (
        <div key={option} className="flex items-center space-x-2">
          <Checkbox
            id={option}
            checked={selected.includes(option)}
            onCheckedChange={(checked) => {
              if (checked) {
                onChange([...selected, option]);
              } else {
                onChange(selected.filter((s) => s !== option));
              }
            }}
          />
          <label htmlFor={option} className="text-sm cursor-pointer">
            {option}
          </label>
        </div>
      ))}
    </div>
  );

  // Filter bookings based on search and filters
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.propertyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatuses.length === 0 || 
      selectedStatuses.some(status => booking.status.toLowerCase().includes(status.toLowerCase().replace(/\s+/g, '_')));
    
    const matchesPaymentStatus = selectedPaymentStatuses.length === 0 ||
      selectedPaymentStatuses.some(paymentStatus => 
        booking.paymentStatus.toLowerCase() === paymentStatus.toLowerCase().replace(/\s+/g, '_')
      );
    
    const matchesChannel = selectedChannels.length === 0 ||
      selectedChannels.includes(booking.channel);
    
    return matchesSearch && matchesStatus && matchesPaymentStatus && matchesChannel;
  });

  if (loading) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <div className="text-center py-12 text-muted-foreground">Loading bookings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4 p-4 md:p-6">
        <div className="text-center py-12 text-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4 md:p-6">
      {/* Top Action Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by guest name, booking ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {/* Desktop-only Filters */}
          <div className="hidden md:flex flex-wrap gap-2">
            {/* Status Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  Status <ChevronDown className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Filter by Status</h4>
                  <FilterCheckboxGroup 
                    options={statusOptions} 
                    selected={selectedStatuses} 
                    onChange={setSelectedStatuses} 
                  />
                  <div className="flex gap-2 justify-end pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => setSelectedStatuses([])}>
                      Cancel
                    </Button>
                    <Button size="sm">Apply</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Payment Status Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  Payment Status <ChevronDown className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Filter by Payment Status</h4>
                  <FilterCheckboxGroup 
                    options={paymentStatusOptions} 
                    selected={selectedPaymentStatuses} 
                    onChange={setSelectedPaymentStatuses} 
                  />
                  <div className="flex gap-2 justify-end pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => setSelectedPaymentStatuses([])}>
                      Cancel
                    </Button>
                    <Button size="sm">Apply</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Channel Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  Channel <ChevronDown className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Filter by Channel</h4>
                  <FilterCheckboxGroup 
                    options={channelOptions} 
                    selected={selectedChannels} 
                    onChange={setSelectedChannels} 
                  />
                  <div className="flex gap-2 justify-end pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => setSelectedChannels([])}>
                      Cancel
                    </Button>
                    <Button size="sm">Apply</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Check-in Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  Check-in <ChevronDown className="h-4 w-4" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="space-y-4">
                  <h4 className="font-semibold text-sm">Filter by Check-in Date</h4>
                  <Select value={checkInOperator} onValueChange={setCheckInOperator}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {operatorOptions.map((op) => (
                        <SelectItem key={op} value={op}>{op}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkInDate ? format(checkInDate, 'PPP') : 'Select date'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={checkInDate}
                        onSelect={setCheckInDate}
                        initialFocus
                        className="pointer-events-auto"
                      />
                    </PopoverContent>
                  </Popover>
                  <div className="flex gap-2 justify-end pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => setCheckInDate(undefined)}>
                      Cancel
                    </Button>
                    <Button size="sm">Apply</Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Sort - Desktop */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="arrival_asc">Arrival date (Asc)</SelectItem>
                <SelectItem value="arrival_desc">Arrival date (Desc)</SelectItem>
                <SelectItem value="departure_asc">Departure date (Asc)</SelectItem>
                <SelectItem value="departure_desc">Departure date (Desc)</SelectItem>
                <SelectItem value="create_asc">Create date (Asc)</SelectItem>
                <SelectItem value="create_desc">Create date (Desc)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* All Filters - Visible on all screens */}
          <Sheet open={allFiltersOpen} onOpenChange={setAllFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                All Filters
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle>All Filters</SheetTitle>
              </SheetHeader>
              <div className="space-y-6 mt-6">
                {/* Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((status) => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Payment Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Payment Status</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentStatusOptions.map((status) => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Security Deposit Status */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Security Deposit Status</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      {securityDepositOptions.map((status) => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Total */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Total</label>
                  <div className="flex gap-2">
                    <Select value={filterTotalOperator} onValueChange={setFilterTotalOperator}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {operatorOptions.map((op) => (
                          <SelectItem key={op} value={op}>{op}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      type="number"
                      placeholder="Enter amount"
                      value={filterTotalValue}
                      onChange={(e) => setFilterTotalValue(e.target.value)}
                    />
                  </div>
                </div>

                {/* Channel */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Channel</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select..." />
                    </SelectTrigger>
                    <SelectContent>
                      {channelOptions.map((channel) => (
                        <SelectItem key={channel} value={channel}>{channel}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Check-in */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Check-in</label>
                  <div className="space-y-2">
                    <Select value={filterCheckInOperator} onValueChange={setFilterCheckInOperator}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {operatorOptions.map((op) => (
                          <SelectItem key={op} value={op}>{op}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left font-normal">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {filterCheckInDate ? format(filterCheckInDate, 'PPP') : 'Select date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={filterCheckInDate}
                          onSelect={setFilterCheckInDate}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {/* External ID */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">External ID</label>
                  <div className="space-y-2">
                    <Select value={filterExternalIdOperator} onValueChange={setFilterExternalIdOperator}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {externalIdOperators.map((op) => (
                          <SelectItem key={op} value={op}>{op}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Input
                      placeholder="Enter external ID"
                      value={filterExternalIdValue}
                      onChange={(e) => setFilterExternalIdValue(e.target.value)}
                    />
                  </div>
                </div>

                {/* Sort */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sort by..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="arrival_asc">Arrival date (Ascending)</SelectItem>
                      <SelectItem value="arrival_desc">Arrival date (Descending)</SelectItem>
                      <SelectItem value="departure_asc">Departure date (Ascending)</SelectItem>
                      <SelectItem value="departure_desc">Departure date (Descending)</SelectItem>
                      <SelectItem value="create_asc">Create date (Ascending)</SelectItem>
                      <SelectItem value="create_desc">Create date (Descending)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2 pt-4 border-t sticky bottom-0 bg-background pb-4">
                  <Button variant="outline" className="flex-1" onClick={() => setAllFiltersOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={() => setAllFiltersOpen(false)}>
                    Apply Filters
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="border border-border rounded-lg overflow-hidden">
        {/* Desktop Table Header */}
        <div className="hidden md:flex items-center bg-muted/50 border-b border-border px-4 py-3 font-semibold text-sm">
          <div className="w-32">ID</div>
          <div className="flex-1 min-w-[200px]">Booking Info</div>
          <div className="w-44">Status</div>
          <div className="w-48">Dates</div>
          <div className="w-24">Guests</div>
          <div className="w-32">Payable Amount</div>
          <div className="w-36">Payment Status</div>
          <div className="w-32">Channel</div>
        </div>

        {/* Booking Rows */}
        <div className="divide-y divide-border">
          {filteredBookings.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              No bookings found
            </div>
          ) : (
            filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col md:flex-row md:items-center gap-4 md:gap-0 p-4 hover:bg-muted/30 transition-colors"
              >
                {/* ID */}
                <div className="md:w-32">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">ID: </span>
                  <span className="font-mono text-sm">#{booking.id}</span>
                </div>

                {/* Booking Info */}
                <div className="flex-1 min-w-[200px]">
                  <div className="flex items-center gap-3">
                    <img
                      src={booking.thumbnail}
                      alt={booking.title}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div>
                      <div className="font-semibold text-sm">{booking.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {booking.propertyName}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div className="md:w-44">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Status: </span>
                  <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", getStatusColor(booking.status))} />
                    <span className="text-sm">{getStatusLabel(booking.status)}</span>
                  </div>
                </div>

                {/* Dates */}
                <div className="md:w-48">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Dates: </span>
                  <span className="text-sm">
                    {booking.checkIn} → {booking.checkOut}
                  </span>
                </div>

                {/* Guests */}
                <div className="md:w-24">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Guests: </span>
                  <span className="text-sm">{booking.guests} adults</span>
                </div>

                {/* Payable Amount */}
                <div className="md:w-32">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Amount: </span>
                  <span className="font-semibold text-sm">₹{booking.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>

                {/* Payment Status */}
                <div className="md:w-36">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Payment: </span>
                  <Badge className={cn("text-xs", getPaymentStatusColor(booking.paymentStatus))}>
                    {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                  </Badge>
                </div>

                {/* Channel */}
                <div className="md:w-32">
                  <span className="md:hidden text-xs text-muted-foreground font-medium">Channel: </span>
                  <span className="text-sm">{booking.channel || '—'}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <div>Showing 1-{filteredBookings.length} of {filteredBookings.length} bookings</div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>Previous</Button>
          <Button variant="outline" size="sm" disabled>Next</Button>
        </div>
      </div>
    </div>
  );
};

