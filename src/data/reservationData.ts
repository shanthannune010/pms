export type ReservationStatus = 'confirmed' | 'pending' | 'cancelled' | 'inquiry' | 'reserved';
export type PaymentStatus = 'fully_paid' | 'partially_paid' | 'pending' | 'refunded';
export type BookingChannel = 'airbnb' | 'booking' | 'vrbo' | 'direct' | 'expedia' | 'manual';
export type StayStatus = 'upcoming' | 'checked_in' | 'checked_out' | 'no_show';
export type EventType = 'imported' | 'created' | 'confirmed' | 'modified' | 'cancelled' | 'payment_received';
export type TransportMethod = 'train' | 'car' | 'flight' | 'other' | 'public_transport';
export type BlockReason = 'onboarding' | 'offboarding' | 'deactivated_units' | 'maintenance_issues' | 'owner_block' | 'migrated_unit_block' | 'do_not_sell' | 'out_of_order' | 'other';
export type CancellationPolicyType = 'flexible' | 'moderate' | 'firm' | 'strict' | 'super_strict' | 'non_refundable';

export interface GuestInfo {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  additionalEmail?: string;
  additionalPhone?: string;
  city?: string;
  country?: string;
  street?: string;
  state?: string;
  zipCode?: string;
  notes?: string;
  autoReview: boolean;
  allergies?: string[];
  interests?: string[];
  dietaryPreferences?: string[];
  preferredLanguage?: string;
  birthday?: string;
  gender?: 'male' | 'female' | 'other';
  pronouns?: 'he/him/his' | 'she/her/hers' | 'they/them/their' | 'xe/xem/xyr';
  maritalStatus?: 'single' | 'married' | 'widowed' | 'divorced' | 'separated';
  kids?: number;
  passportNumber?: string;
  identityCardNumber?: string;
  nationality?: string;
  documents?: { type: string; url: string }[];
  externalProfiles?: { platform: string; url: string }[];
  marketingConsent: boolean;
}

export interface TravelInfo {
  transportMethod?: TransportMethod;
  flightNumber?: string;
  reasonOfVisit?: 'business' | 'other' | 'event' | 'family' | 'leisure';
  bookedOnBehalf?: 'yes' | 'no';
}

export interface FolioLineItem {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  type: 'charge' | 'credit';
}

export interface Payment {
  id: string;
  date: string;
  status: 'approved' | 'pending' | 'failed';
  method: string;
  platform: BookingChannel;
  amount: number;
  processorAccount?: string;
  creationDate?: string;
}

export interface ActivityLog {
  id: string;
  eventType: EventType;
  description: string;
  timestamp: string;
  source: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  assignedTo?: string;
  dueDate?: string;
}

export interface Reservation {
  id: string;
  reservationId: string;
  guestName: string;
  guestInfo: GuestInfo;
  travelInfo?: TravelInfo;
  propertyId: string;
  propertyName: string;
  status: ReservationStatus;
  channel: BookingChannel;
  checkIn: string;
  checkInTime: string;
  checkOut: string;
  checkOutTime: string;
  nights: number;
  inboxDate: string;
  guests: {
    adults: number;
    children: number;
    infants: number;
    pets: number;
  };
  stayStatus: StayStatus;
  paymentStatus: PaymentStatus;
  paidAmount: number;
  totalAmount: number;
  balanceDue: number;
  payout: number;
  currency: string;
  financialSummary: {
    payout: number;
    ownerRevenue: number;
    yourCommission: number;
    netIncome: number;
    yourCommissionInclTax: number;
    channelCommission: number;
  };
  folioItems: FolioLineItem[];
  payments: Payment[];
  cancellationPolicy: CancellationPolicyType;
  mealPlan?: string;
  opportunityName?: string;
  specialRequests?: string;
  notes?: string;
  extraInformation?: string;
  isConnected: boolean;
  invoiceSent: boolean;
  invoiceSentBy?: string;
  tasks: Task[];
  activityLog: ActivityLog[];
  createdDate: string;
  eta?: string;
  etd?: string;
}

const generateReservations = (): Reservation[] => {
  const channels: BookingChannel[] = ['airbnb', 'booking', 'vrbo', 'direct', 'expedia'];
  const statuses: ReservationStatus[] = ['confirmed', 'pending', 'cancelled'];
  const stayStatuses: StayStatus[] = ['upcoming', 'checked_in', 'checked_out'];
  
  return Array.from({ length: 25 }, (_, i) => {
    const checkIn = new Date(Date.now() + (Math.random() * 180 - 90) * 24 * 60 * 60 * 1000);
    const nights = Math.floor(Math.random() * 14) + 1;
    const checkOut = new Date(checkIn.getTime() + nights * 24 * 60 * 60 * 1000);
    const adults = Math.floor(Math.random() * 4) + 1;
    const accommodationFare = Math.floor(Math.random() * 2000) + 500;
    const cleaningFee = Math.floor(Math.random() * 200) + 50;
    const channelCommission = Math.floor(accommodationFare * 0.03);
    const totalAmount = accommodationFare + cleaningFee - channelCommission;
    const paidAmount = Math.random() > 0.3 ? totalAmount : Math.floor(totalAmount * (Math.random() * 0.5 + 0.3));

    return {
      id: `res-${i + 1}`,
      reservationId: `RES${Math.random().toString(36).substring(2, 12).toUpperCase()}`,
      guestName: `Guest ${i + 1}`,
      guestInfo: {
        id: `guest-${i + 1}`,
        firstName: `Guest`,
        lastName: `${i + 1}`,
        email: `guest${i + 1}@example.com`,
        phone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
        autoReview: Math.random() > 0.5,
        notes: Math.random() > 0.5 ? 'Regular guest, prefers early check-in.' : undefined,
        marketingConsent: Math.random() > 0.5,
        preferredLanguage: 'English',
      },
      travelInfo: Math.random() > 0.5 ? {
        transportMethod: 'flight',
        flightNumber: `AA${Math.floor(Math.random() * 9000) + 1000}`,
        reasonOfVisit: 'leisure',
      } : undefined,
      propertyId: `prop-${Math.floor(Math.random() * 18) + 1}`,
      propertyName: `Property ${Math.floor(Math.random() * 18) + 1}`,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      channel: channels[Math.floor(Math.random() * channels.length)],
      checkIn: checkIn.toISOString().split('T')[0],
      checkInTime: '15:00',
      checkOut: checkOut.toISOString().split('T')[0],
      checkOutTime: '11:00',
      nights,
      inboxDate: new Date(checkIn.getTime() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      guests: {
        adults,
        children: Math.floor(Math.random() * 3),
        infants: Math.floor(Math.random() * 2),
        pets: Math.floor(Math.random() * 2),
      },
      stayStatus: stayStatuses[Math.floor(Math.random() * stayStatuses.length)],
      paymentStatus: paidAmount >= totalAmount ? 'fully_paid' : paidAmount > 0 ? 'partially_paid' : 'pending',
      paidAmount,
      totalAmount,
      balanceDue: totalAmount - paidAmount,
      payout: Math.floor(totalAmount * 0.85),
      currency: 'USD',
      financialSummary: {
        payout: Math.floor(totalAmount * 0.85),
        ownerRevenue: Math.floor(totalAmount * 0.70),
        yourCommission: Math.floor(totalAmount * 0.15),
        netIncome: Math.floor(totalAmount * 0.12),
        yourCommissionInclTax: Math.floor(totalAmount * 0.17),
        channelCommission,
      },
      folioItems: [
        { id: 'folio-1', category: 'Accommodation fare', description: 'Nightly rate', amount: accommodationFare, date: checkIn.toISOString().split('T')[0], type: 'charge' },
        { id: 'folio-2', category: 'Cleaning fee', description: 'One-time cleaning', amount: cleaningFee, date: checkIn.toISOString().split('T')[0], type: 'charge' },
        { id: 'folio-3', category: 'Host channel fee', description: 'Platform commission', amount: -channelCommission, date: checkIn.toISOString().split('T')[0], type: 'credit' },
      ],
      payments: [
        {
          id: 'pay-1',
          date: new Date(checkIn.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          status: 'approved',
          method: 'Credit Card',
          platform: channels[Math.floor(Math.random() * channels.length)],
          amount: paidAmount,
          processorAccount: 'Main Account',
          creationDate: new Date(checkIn.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        },
      ],
      cancellationPolicy: 'flexible',
      mealPlan: Math.random() > 0.7 ? 'Breakfast included' : 'Not included',
      isConnected: Math.random() > 0.2,
      invoiceSent: Math.random() > 0.5,
      invoiceSentBy: Math.random() > 0.5 ? 'admin@example.com' : undefined,
      tasks: [],
      activityLog: [
        {
          id: 'log-1',
          eventType: 'imported',
          description: 'Reservation imported to Guesty',
          timestamp: new Date(checkIn.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          source: 'Guesty',
        },
        {
          id: 'log-2',
          eventType: 'confirmed',
          description: 'Reservation confirmed',
          timestamp: new Date(checkIn.getTime() - 6 * 24 * 60 * 60 * 1000).toISOString(),
          source: 'AirbnbChannelService',
        },
      ],
      createdDate: new Date(checkIn.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    };
  });
};

export let reservations: Reservation[] = generateReservations();

export const getReservationById = (id: string): Reservation | undefined => {
  return reservations.find(res => res.id === id);
};

export const updateReservation = (id: string, updates: Partial<Reservation>) => {
  reservations = reservations.map(res => res.id === id ? { ...res, ...updates } : res);
};

export const getChannelLabel = (channel: BookingChannel): string => {
  const labels: Record<BookingChannel, string> = {
    airbnb: 'Airbnb',
    booking: 'Booking.com',
    vrbo: 'VRBO',
    direct: 'Direct',
    expedia: 'Expedia',
    manual: 'Manual',
  };
  return labels[channel];
};

export const getStatusColor = (status: ReservationStatus): string => {
  const colors: Record<ReservationStatus, string> = {
    confirmed: 'bg-success text-success-foreground',
    pending: 'bg-warning text-warning-foreground',
    cancelled: 'bg-danger text-danger-foreground',
    inquiry: 'bg-muted text-muted-foreground',
    reserved: 'bg-primary text-primary-foreground',
  };
  return colors[status];
};

export const getPaymentStatusColor = (status: PaymentStatus): string => {
  const colors: Record<PaymentStatus, string> = {
    fully_paid: 'bg-success text-success-foreground',
    partially_paid: 'bg-warning text-warning-foreground',
    pending: 'bg-muted text-muted-foreground',
    refunded: 'bg-danger text-danger-foreground',
  };
  return colors[status];
};