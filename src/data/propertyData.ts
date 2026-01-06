import property1 from '@/assets/property-1.jpg';
import property2 from '@/assets/property-2.jpg';
import property3 from '@/assets/property-3.jpg';
import property4 from '@/assets/property-4.jpg';
import property5 from '@/assets/property-5.jpg';
import property6 from '@/assets/property-6.jpg';
import property7 from '@/assets/property-7.jpg';
import property8 from '@/assets/property-8.jpg';

export const propertyImages = [
  property1, property2, property3, property4, 
  property5, property6, property7, property8
];

export type PropertyType =
  | 'apartment' | 'bungalow' | 'cabin' | 'castle' | 'house' 
  | 'aparthotel' | 'studio' | 'beach_house' | 'barn' | 'cottage' 
  | 'farm_stay' | 'guesthouse' | 'house_boat' | 'lodge' | 'loft' 
  | 'penthouse' | 'resort' | 'rv' | 'town_house' | 'treehouse' | 'villa';

export type ListingType = 'private_room' | 'entire_home';
export type PropertyStatus = 'listed' | 'unlisted';
export type CleaningStatus = 'clean' | 'in_progress' | 'dirty';
export type Channel = 'airbnb' | 'booking' | 'vrbo';
export type RoomType = 'balcony' | 'bedroom' | 'bathroom' | 'dining_room' | 'kitchen' | 'kitchenette' | 'pool' | 'exterior' | 'darkroom';
export type BedType = 'king' | 'queen' | 'double' | 'single' | 'bunk' | 'sofa' | 'crib' | 'toddler' | 'air_mattress' | 'floor_mattress' | 'water_bed';
export type BathroomType = 'full' | 'half';

export interface Bed {
  id: string;
  type: BedType;
}

export interface Room {
  id: string;
  type: RoomType;
  name: string;
  isShared: boolean;
  bathroomType?: BathroomType;
  beds?: Bed[];
}

export interface Location {
  addressMode: 'full' | 'coordinates';
  street?: string;
  city: string;
  state: string;
  country: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  neighborhood?: string;
  county?: string;
  buildingName?: string;
  unit?: string;
  floor?: string;
  landmark?: string;
}

export interface Pricing {
  weekdayPrice: number;
  weekendPrice: number;
  cleaningFee: number;
  cleaningFeeType: 'per_night' | 'per_day' | 'per_guest';
  extraPersonFee: number;
  securityDeposit: number;
  weeklyDiscount: number;
  monthlyDiscount: number;
  markupMarkdown: number;
  currency: string;
}

export interface Availability {
  minStay: number;
  maxStay: number;
  bookingCategory: 'instant' | 'request';
}

export interface CheckInPolicy {
  startTime: string;
  endTime: string;
  autoBlockBefore: boolean;
  earlyCheckInTime?: string;
  doorCode?: string;
  lockCode?: string;
}

export interface CheckOutPolicy {
  time: string;
  autoBlockAfter: boolean;
  lateCheckOutTime?: string;
}

export interface ArrivalInstructions {
  entryMethod: string;
  backupEntryMethod?: string;
  additionalInstructions?: string;
  photo?: string;
  luggageStorage?: string;
  checkoutInstructions?: string;
}

export interface HouseRules {
  suitableForChildren: boolean;
  suitableForInfants: boolean;
  allowPets: boolean;
  allowSmoking: boolean;
  allowParties: boolean;
  quietTime: boolean;
  minGuestAge: number;
  additionalRules?: string;
}

export interface CancellationPolicy {
  type: 'free' | 'flexible' | 'semi_flexible' | 'semi_moderate' | 'moderate' | 'firm' | 'semi_strict' | 'strict' | 'super_strict' | 'non_refundable';
  fee: 'total' | '50_percent' | 'first_night';
  applyToManual: boolean;
}

export interface Policies {
  checkIn: CheckInPolicy;
  checkOut: CheckOutPolicy;
  arrival: ArrivalInstructions;
  houseRules: HouseRules;
  cancellation: CancellationPolicy;
}

export interface Property {
  id: string;
  name: string;
  listingType: ListingType;
  propertyType: PropertyType;
  propertySize: number;
  propertySizeUnit: string;
  occupancy: number;
  location: Location;
  rooms: Room[];
  amenities: string[];
  pricing: Pricing;
  availability: Availability;
  policies: Policies;
  images: string[];
  imageDescriptions?: string[];
  imageCategories?: string[];
  coverImage?: string;
  status: PropertyStatus;
  cleaningStatus: CleaningStatus;
  connectedChannels: Channel[];
  nickname?: string;
  tags: string[];
  score: number;
  legalEntity?: string;
  rentalAgreement?: string;
  registrationNumber?: string;
  registrationIssueDate?: string;
  registrationJurisdiction?: string;
  ownerId?: string;
  homeowner?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    notes?: string;
  };
  createdDate: string;
  lastUpdated: string;
  description?: {
    title: string;
    summary: string;
    space?: string;
    guestAccess?: string;
    neighborhood?: string;
    gettingAround?: string;
    otherNotes?: string;
    interaction?: string;
  };
}

export const propertyTypes: { value: PropertyType; label: string }[] = [
  { value: 'apartment', label: 'Apartment' },
  { value: 'bungalow', label: 'Bungalow' },
  { value: 'cabin', label: 'Cabin' },
  { value: 'castle', label: 'Castle' },
  { value: 'house', label: 'House' },
  { value: 'aparthotel', label: 'Aparthotel' },
  { value: 'studio', label: 'Studio' },
  { value: 'beach_house', label: 'Beach House' },
  { value: 'barn', label: 'Barn' },
  { value: 'cottage', label: 'Cottage' },
  { value: 'farm_stay', label: 'Farm Stay' },
  { value: 'guesthouse', label: 'Guesthouse' },
  { value: 'house_boat', label: 'House Boat' },
  { value: 'lodge', label: 'Lodge' },
  { value: 'loft', label: 'Loft' },
  { value: 'penthouse', label: 'Penthouse' },
  { value: 'resort', label: 'Resort' },
  { value: 'rv', label: 'RV' },
  { value: 'town_house', label: 'Town House' },
  { value: 'treehouse', label: 'Treehouse' },
  { value: 'villa', label: 'Villa' },
];

export const bedTypes: { value: BedType; label: string }[] = [
  { value: 'king', label: 'King Bed' },
  { value: 'queen', label: 'Queen Bed' },
  { value: 'double', label: 'Double Bed' },
  { value: 'single', label: 'Single Bed' },
  { value: 'bunk', label: 'Bunk Bed' },
  { value: 'sofa', label: 'Sofa Bed' },
  { value: 'crib', label: 'Crib' },
  { value: 'toddler', label: 'Toddler Bed' },
  { value: 'air_mattress', label: 'Air Mattress' },
  { value: 'floor_mattress', label: 'Floor Mattress' },
  { value: 'water_bed', label: 'Water Bed' },
];

export const roomTypes: { value: RoomType; label: string }[] = [
  { value: 'balcony', label: 'Balcony' },
  { value: 'bedroom', label: 'Bedroom' },
  { value: 'bathroom', label: 'Bathroom' },
  { value: 'dining_room', label: 'Dining Room' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'kitchenette', label: 'Kitchenette' },
  { value: 'pool', label: 'Pool' },
  { value: 'exterior', label: 'Exterior' },
  { value: 'darkroom', label: 'Darkroom' },
];

export const amenitiesData: { category: string; items: string[] }[] = [
  {
    category: 'Popular Amenities',
    items: ['Air conditioning', 'Bed linens', 'Cable TV', 'Dryer', 'Elevator', 'Essentials', 'Hair dryer', 'Hangers', 'Heating', 'Indoor fireplace', 'Internet', 'Iron', 'Kitchen', 'Patio or balcony', 'TV', 'Washer', 'Wireless Internet'],
  },
  {
    category: 'Accessibility',
    items: ['Accessible-height bed', 'Accessible-height toilet', 'Disabled parking spot', 'Grab-rails for shower and toilet', 'Grab-rails in toilet', 'Path to entrance lit at night', 'Roll-in shower with shower bench or chair', 'Shower bench', 'Shower chair', 'Single level home', 'Step-free access', 'Tub with shower bench', 'Wheelchair accessible', 'Wide clearance to bed', 'Wide clearance to shower and toilet', 'Wide doorway', 'Wide hallway clearance'],
  },
  {
    category: 'Bathroom',
    items: ['Body soap', 'Cleaning products', 'Conditioner', 'Hot water', 'Shampoo', 'Shower gel', 'Towels provided'],
  },
  {
    category: 'Bedroom & Laundry',
    items: ['Clothing storage', 'Coin Laundry', 'Dryer in common space', 'Mosquito net', 'Washer in common space'],
  },
  {
    category: 'Entertainment',
    items: ['Dvd player', 'Foosball table', 'Game room', 'Piano', 'Ping pong table', 'Pool table', 'Sound system'],
  },
  {
    category: 'Family',
    items: ['Baby bath', 'Baby monitor', 'Babysitter recommendations', 'Bathtub', 'Board games', 'Changing table', "Children's books and toys", "Children's dinnerware", 'Crib', 'Family/kid friendly', 'Fireplace guards', 'Game console', 'High chair', 'Outlet covers', "Pack 'n play/travel crib", 'Room-darkening shades', 'Stair gates', 'Table corner guards', 'Window guards'],
  },
  {
    category: 'Heating & Cooling',
    items: ['Portable fans'],
  },
  {
    category: 'Home Safety',
    items: ['Carbon monoxide detector', 'Emergency exit', 'Fire extinguisher', 'First aid kit', 'Smoke detector'],
  },
  {
    category: 'Kitchen & Dining',
    items: ['Baking sheet', 'Barbeque utensils', 'Blender', 'Breakfast', 'Coffee', 'Coffee maker', 'Cookware', 'Dining table', 'Dishes and silverware', 'Dishwasher', 'Freezer', 'Ice maker', 'Kettle', 'Microwave', 'Mini fridge', 'Oven', 'Refrigerator', 'Rice maker', 'Stove', 'Toaster', 'Trash compactor', 'Wine glasses'],
  },
  {
    category: 'Location',
    items: ['Beach', 'Beach Front', 'Beach View', 'Beach access', 'City View', 'Desert View', 'Downtown', 'Garden View', 'Golf course front', 'Golf view', 'Lake', 'Lake Front', 'Lake access', 'Laundromat nearby', 'Mountain', 'Mountain view', 'Near Ocean', 'Ocean Front', 'Resort', 'Resort access', 'Rural', 'Sea view', 'Ski In', 'Ski Out', 'Ski In/Ski Out', 'Town', 'Village', 'Water View', 'Waterfront'],
  },
  {
    category: 'Nearby Activities',
    items: ['Casinos', 'Cycling', 'Fishing', 'Golf - Optional', 'Horseback Riding', 'Mountain Climbing', 'Museums', 'Rock Climbing', 'Shopping', 'Theme Parks', 'Water Parks', 'Water Sports', 'Zoo'],
  },
  {
    category: 'Outdoor',
    items: ['BBQ grill', 'Beach essentials', 'Bicycles available', 'Bikes', 'Boat slip', 'Doorman', 'Fire Pit', 'Garden or backyard', 'Hammock', 'Kayak', 'Outdoor kitchen', 'Outdoor seating (furniture)', 'River'],
  },
  {
    category: 'Parking',
    items: ['Free parking on premises', 'Free parking on street', 'Garage', 'Paid parking', 'Paid parking off premises'],
  },
  {
    category: 'Pool',
    items: ['Communal pool', 'Indoor pool', 'Outdoor pool', 'Private pool', 'Rooftop pool', 'Swimming pool'],
  },
  {
    category: 'Services & Extras',
    items: ['Ceiling fan', 'EV charger', 'Extra pillows and blankets', 'Pocket Wifi', 'Private entrance', 'Safe', 'Stereo system'],
  },
  {
    category: 'Wellness',
    items: ['Gym', 'Hot tub', 'Sauna', 'Spa'],
  },
];

const generateProperties = (): Property[] => {
  const cities = ['Miami', 'Los Angeles', 'New York', 'Austin', 'Seattle', 'Denver', 'Boston', 'Portland', 'San Diego', 'Chicago'];
  const states = ['Florida', 'California', 'New York', 'Texas', 'Washington', 'Colorado', 'Massachusetts', 'Oregon', 'California', 'Illinois'];
  
  return Array.from({ length: 18 }, (_, i) => {
    const propertyType = propertyTypes[Math.floor(Math.random() * propertyTypes.length)];
    const city = cities[i % cities.length];
    const state = states[i % states.length];
    
    return {
      id: `prop-${i + 1}`,
      name: `${propertyType.label} ${i + 1} - ${city}`,
      listingType: Math.random() > 0.5 ? 'entire_home' : 'private_room',
      propertyType: propertyType.value,
      propertySize: Math.floor(Math.random() * 2000) + 500,
      propertySizeUnit: 'sqft',
      occupancy: Math.floor(Math.random() * 8) + 2,
      location: {
        addressMode: 'full',
        street: `${Math.floor(Math.random() * 9999)} Main St`,
        city,
        state,
        country: 'USA',
        zipCode: `${Math.floor(Math.random() * 90000) + 10000}`,
        latitude: 25.7617 + (Math.random() * 20),
        longitude: -80.1918 + (Math.random() * 50),
      },
      rooms: [
        { id: 'room-1', type: 'bedroom', name: 'Master Bedroom', isShared: false, beds: [{ id: 'bed-1', type: 'king' }] },
        { id: 'room-2', type: 'bedroom', name: 'Guest Bedroom', isShared: false, beds: [{ id: 'bed-2', type: 'queen' }] },
        { id: 'room-3', type: 'bathroom', name: 'Main Bathroom', isShared: false, bathroomType: 'full' },
      ],
      amenities: amenitiesData[0].items.slice(0, Math.floor(Math.random() * 10) + 5),
      pricing: {
        weekdayPrice: Math.floor(Math.random() * 300) + 100,
        weekendPrice: Math.floor(Math.random() * 400) + 150,
        cleaningFee: Math.floor(Math.random() * 100) + 50,
        cleaningFeeType: 'per_night',
        extraPersonFee: Math.floor(Math.random() * 50) + 10,
        securityDeposit: Math.floor(Math.random() * 500) + 200,
        weeklyDiscount: Math.floor(Math.random() * 20),
        monthlyDiscount: Math.floor(Math.random() * 30),
        markupMarkdown: 0,
        currency: 'USD',
      },
      availability: {
        minStay: Math.floor(Math.random() * 3) + 1,
        maxStay: Math.floor(Math.random() * 60) + 30,
        bookingCategory: Math.random() > 0.5 ? 'instant' : 'request',
      },
      policies: {
        checkIn: {
          startTime: '15:00',
          endTime: '22:00',
          autoBlockBefore: false,
          doorCode: '1234',
        },
        checkOut: {
          time: '11:00',
          autoBlockAfter: false,
        },
        arrival: {
          entryMethod: 'Door code',
          additionalInstructions: 'Please remove shoes at entrance.',
        },
        houseRules: {
          suitableForChildren: true,
          suitableForInfants: Math.random() > 0.5,
          allowPets: Math.random() > 0.6,
          allowSmoking: false,
          allowParties: false,
          quietTime: true,
          minGuestAge: 18,
        },
        cancellation: {
          type: 'flexible',
          fee: 'first_night',
          applyToManual: true,
        },
      },
      images: Array.from({ length: 6 }, (_, j) => propertyImages[(i + j) % propertyImages.length]),
      status: Math.random() > 0.2 ? 'listed' : 'unlisted',
      cleaningStatus: ['clean', 'in_progress', 'dirty'][Math.floor(Math.random() * 3)] as CleaningStatus,
      connectedChannels: ['airbnb', 'booking', 'vrbo'].slice(0, Math.floor(Math.random() * 3) + 1) as Channel[],
      nickname: Math.random() > 0.5 ? `${city} Retreat` : undefined,
      tags: ['beach', 'family-friendly', 'luxury'].slice(0, Math.floor(Math.random() * 3)),
      score: Math.floor(Math.random() * 55) + 40,
      legalEntity: 'ABC Property Management LLC',
      registrationNumber: `REG-${Math.floor(Math.random() * 100000)}`,
      ownerId: `user-${Math.floor(Math.random() * 5) + 1}`,
      createdDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: {
        title: `Beautiful ${propertyType.label} in ${city}`,
        summary: `Experience the perfect getaway in this stunning ${propertyType.label}. Located in the heart of ${city}, this property offers comfort and convenience.`,
        space: 'Spacious and modern interior with all amenities.',
        neighborhood: `Located in a vibrant ${city} neighborhood.`,
      },
    };
  });
};

export let properties: Property[] = generateProperties();

export const addProperty = (property: Property) => {
  properties = [...properties, property];
};

export const updateProperty = (id: string, updates: Partial<Property>) => {
  properties = properties.map(prop => prop.id === id ? { ...prop, ...updates } : prop);
};

export const deleteProperty = (id: string) => {
  properties = properties.filter(prop => prop.id !== id);
};

export const getPropertyTypeLabel = (type: PropertyType): string => {
  return propertyTypes.find(pt => pt.value === type)?.label || type;
};

export const getPropertyStatusColor = (status: PropertyStatus): string => {
  return status === 'listed' ? 'bg-success' : 'bg-warning';
};

export const getCleaningStatusColor = (status: CleaningStatus): string => {
  const colors: Record<CleaningStatus, string> = {
    clean: 'bg-success',
    in_progress: 'bg-warning',
    dirty: 'bg-danger',
  };
  return colors[status];
};
