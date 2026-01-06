import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Property, getPropertyTypeLabel } from '@/data/propertyData';
import { WorkingPropertyData } from '@/lib/workingSupabaseService';
import { workingSupabaseService } from '@/lib/workingSupabaseService';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/common/Badge';
import { ArrowLeft, Edit, Trash2, ExternalLink, MapPin, Home, Users, DollarSign, Calendar, Shield, Image as ImageIcon, Settings, Loader2, Star } from 'lucide-react';
import { useToastContext } from '@/contexts/ToastContext';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [expandedSections, setExpandedSections] = useState<string[]>(['images', 'details']);
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const transformPropertyData = (data: WorkingPropertyData): Property => {
    return {
      id: data.id || '',
      name: data.property_name || '',
      listingType: data.listing_type as 'private_room' | 'entire_home' || 'entire_home',
      propertyType: data.property_type as any || 'house',
      propertySize: data.property_size || 0,
      propertySizeUnit: data.unit || 'sqft',
      occupancy: data.occupancy || 1,
      location: {
        addressMode: 'full',
        street: data.street || '',
        city: data.city || '',
        state: data.state || '',
        country: data.country || '',
        zipCode: data.zipcode?.toString() || '',
        latitude: data.latitude,
        longitude: data.longitude,
      },
      rooms: data.room_type ? [{
        id: 'room-1',
        type: data.room_type as any,
        name: data.room_name || 'Main Room',
        isShared: data.shared_room || false,
        beds: data.bed_type?.map((bed, index) => ({ id: `bed-${index}`, type: bed as any })) || [],
      }] : [],
      amenities: data.popular_amenities || [],
      pricing: {
        weekdayPrice: data.weekday_price || 0,
        weekendPrice: data.weekend_price || 0,
        cleaningFee: data.cleaning_fee || 0,
        cleaningFeeType: 'per_night',
        extraPersonFee: 0,
        securityDeposit: data.security_deposit || 0,
        weeklyDiscount: 0,
        monthlyDiscount: 0,
        markupMarkdown: 0,
        currency: 'USD',
      },
      availability: {
        minStay: data.min_stay || 1,
        maxStay: data.max_stay || 30,
        bookingCategory: 'instant',
      },
      policies: {
        checkIn: {
          startTime: data.check_in_start || '15:00',
          endTime: data.check_in_end || '22:00',
          autoBlockBefore: data.auto_block_night_before || false,
          doorCode: data.door_code,
          lockCode: data.lock_code,
        },
        checkOut: {
          time: data.check_out || '11:00',
          autoBlockAfter: data.auto_block_night_after || false,
        },
        houseRules: {
          suitableForChildren: data.suitable_for_children || false,
          suitableForInfants: data.suitable_for_infants || false,
          allowPets: data.allow_pets || false,
          allowSmoking: data.allow_smoking || false,
          allowParties: data.allow_parties || false,
          quietTime: data.quiet_place || false,
          minGuestAge: data.guests_minimum_age || 18,
          additionalRules: data.additional_house_rules,
        },
        cancellation: {
          type: data.policy_type as any || 'flexible',
          fee: data.cancellation_fee as any || 'first_night',
          applyToManual: data.manual_reservations || false,
        },
      },
      images: data.images ? data.images.split(',') : (data.image ? [data.image] : []),
      imageDescriptions: data.image_descriptions ? data.image_descriptions.split(',') : [],
      imageCategories: data.image_categories ? data.image_categories.split(',') : [],
      coverImage: data.cover_image,
      status: data.active_status ? 'listed' : 'unlisted',
      cleaningStatus: 'clean', // Default value since it's not in WorkingPropertyData
      connectedChannels: [], // Default empty array
      nickname: data.nickname,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      score: 0, // Default value
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
    };
  };

  // Fetch property details from Supabase
  useEffect(() => {
    const fetchProperty = async () => {
      if (!id) return;
      
      setLoading(true);
      setError(null);
      
      try {
        console.log('PropertyDetails: Fetching property with ID:', id);
        const result = await workingSupabaseService.getPropertyById(id);
        
        if (result.success && result.property) {
          const transformedProperty = transformPropertyData(result.property);
          console.log('PropertyDetails: Transformed property:', transformedProperty);
          setProperty(transformedProperty);
        } else {
          console.error('PropertyDetails: Failed to fetch property:', result.error);
          setError(result.error || 'Failed to fetch property');
        }
      } catch (err) {
        console.error('PropertyDetails: Unexpected error:', err);
        setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-foreground">Loading property details...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Error Loading Property</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => navigate('/properties')}>Back to Properties</Button>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Property Not Found</h2>
          <Button onClick={() => navigate('/properties')}>Back to Properties</Button>
        </div>
      </div>
    );
  }

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  const handleDelete = () => {
    showToast('success', 'Property deleted successfully');
    navigate('/properties');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/properties')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">{property.name}</h1>
                <p className="text-sm text-muted-foreground">
                  {property.location.city}, {property.location.state}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Website
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate(`/properties/${id}/edit`)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              <Button variant="outline" size="sm" onClick={handleDelete}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Images Section */}
            <AccordionSection
              title="Property Images"
              icon={<ImageIcon className="w-5 h-5" />}
              isExpanded={expandedSections.includes('images')}
              onToggle={() => toggleSection('images')}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {property.images.map((image, index) => (
                  <div key={index} className="relative group border border-border rounded-lg overflow-hidden">
                    <div className="aspect-video bg-muted">
                      <img 
                        src={image} 
                        alt={`Property ${index + 1}`} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    {property.coverImage === image && (
                      <div className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        Cover
                      </div>
                    )}
                    <div className="p-3 space-y-2 bg-card">
                      {property.imageDescriptions && property.imageDescriptions[index] && (
                        <div>
                          <p className="text-xs text-muted-foreground">Description</p>
                          <p className="text-sm text-foreground">{property.imageDescriptions[index]}</p>
                        </div>
                      )}
                      {property.imageCategories && property.imageCategories[index] && (
                        <div>
                          <p className="text-xs text-muted-foreground">Category</p>
                          <Badge variant="default" className="text-xs">
                            {property.imageCategories[index]}
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AccordionSection>

            {/* Property Details */}
            <AccordionSection
              title="Property Details"
              icon={<Home className="w-5 h-5" />}
              isExpanded={expandedSections.includes('details')}
              onToggle={() => toggleSection('details')}
            >
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Property Type" value={getPropertyTypeLabel(property.propertyType)} />
                <DetailItem label="Listing Type" value={property.listingType === 'entire_home' ? 'Entire Home' : 'Private Room'} />
                <DetailItem label="Property Size" value={`${property.propertySize} ${property.propertySizeUnit}`} />
                <DetailItem label="Occupancy" value={`${property.occupancy} guests`} />
              </div>
            </AccordionSection>

            {/* Location */}
            <AccordionSection
              title="Location"
              icon={<MapPin className="w-5 h-5" />}
              isExpanded={expandedSections.includes('location')}
              onToggle={() => toggleSection('location')}
            >
              <div className="space-y-2">
                <p className="text-foreground">{property.location.street}</p>
                <p className="text-foreground">
                  {property.location.city}, {property.location.state} {property.location.zipCode}
                </p>
                <p className="text-foreground">{property.location.country}</p>
              </div>
            </AccordionSection>

            {/* Rooms & Beds */}
            <AccordionSection
              title="Rooms & Beds"
              icon={<Users className="w-5 h-5" />}
              isExpanded={expandedSections.includes('rooms')}
              onToggle={() => toggleSection('rooms')}
            >
              <div className="space-y-3">
                {property.rooms.map((room) => (
                  <div key={room.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-foreground">{room.name}</h4>
                      <Badge variant={room.isShared ? 'warning' : 'default'}>
                        {room.isShared ? 'Shared' : 'Private'}
                      </Badge>
                    </div>
                    {room.beds && room.beds.length > 0 && (
                      <p className="text-sm text-muted-foreground">
                        {room.beds.length} bed(s)
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </AccordionSection>

            {/* Amenities */}
            <AccordionSection
              title="Amenities"
              icon={<Settings className="w-5 h-5" />}
              isExpanded={expandedSections.includes('amenities')}
              onToggle={() => toggleSection('amenities')}
            >
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="text-sm text-foreground">
                    • {amenity}
                  </div>
                ))}
              </div>
            </AccordionSection>

            {/* Pricing */}
            <AccordionSection
              title="Pricing & Availability"
              icon={<DollarSign className="w-5 h-5" />}
              isExpanded={expandedSections.includes('pricing')}
              onToggle={() => toggleSection('pricing')}
            >
              <div className="grid grid-cols-2 gap-4">
                <DetailItem label="Weekday Price" value={`$${property.pricing.weekdayPrice}/night`} />
                <DetailItem label="Weekend Price" value={`$${property.pricing.weekendPrice}/night`} />
                <DetailItem label="Cleaning Fee" value={`$${property.pricing.cleaningFee}`} />
                <DetailItem label="Security Deposit" value={`$${property.pricing.securityDeposit}`} />
                <DetailItem label="Min Stay" value={`${property.availability.minStay} nights`} />
                <DetailItem label="Max Stay" value={`${property.availability.maxStay} nights`} />
              </div>
            </AccordionSection>

            {/* Policies */}
            <AccordionSection
              title="Policies"
              icon={<Shield className="w-5 h-5" />}
              isExpanded={expandedSections.includes('policies')}
              onToggle={() => toggleSection('policies')}
            >
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Check-in/Check-out</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <DetailItem label="Check-in" value={`${property.policies.checkIn.startTime} - ${property.policies.checkIn.endTime}`} />
                    <DetailItem label="Check-out" value={property.policies.checkOut.time} />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">House Rules</h4>
                  <div className="space-y-2">
                    <RuleItem label="Children" allowed={property.policies.houseRules.suitableForChildren} />
                    <RuleItem label="Pets" allowed={property.policies.houseRules.allowPets} />
                    <RuleItem label="Smoking" allowed={property.policies.houseRules.allowSmoking} />
                    <RuleItem label="Parties" allowed={property.policies.houseRules.allowParties} />
                  </div>
                </div>
              </div>
            </AccordionSection>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Status Card */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Status</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Current Status</span>
                <Badge variant={property.status === 'listed' ? 'success' : 'default'}>
                  {property.status === 'listed' ? 'Listed' : 'Unlisted'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">Last updated: {property.lastUpdated}</p>
            </div>

            {/* Property Score Card */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Property Score</h3>
              <div className="text-center mb-3">
                <div className="text-4xl font-bold text-primary">{property.score}</div>
                <div className="text-sm text-muted-foreground">out of 100</div>
              </div>
              <p className="text-sm text-center text-muted-foreground">
                {property.score >= 80 ? 'Excellent' : property.score >= 60 ? 'Good' : 'Needs Improvement'}
              </p>
            </div>

            {/* Connected Channels */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3">Connected Channels</h3>
              <div className="space-y-2">
                {property.connectedChannels.map((channel) => (
                  <div key={channel} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-success"></div>
                    <span className="text-sm text-foreground capitalize">{channel}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Info */}
            {property.legalEntity && (
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-foreground mb-3">Legal Information</h3>
                <div className="space-y-2 text-sm">
                  <DetailItem label="Legal Entity" value={property.legalEntity} />
                  {property.registrationNumber && (
                    <DetailItem label="Registration #" value={property.registrationNumber} />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const AccordionSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  isExpanded: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}> = ({ title, icon, isExpanded, onToggle, children }) => (
  <div className="bg-card border border-border rounded-lg overflow-hidden">
    <button
      onClick={onToggle}
      className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        {icon}
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <svg
        className={`w-5 h-5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
    {isExpanded && <div className="p-4 border-t border-border">{children}</div>}
  </div>
);

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-foreground font-medium">{value}</p>
  </div>
);

const RuleItem: React.FC<{ label: string; allowed: boolean }> = ({ label, allowed }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-foreground">{label}</span>
    <Badge variant={allowed ? 'success' : 'danger'}>
      {allowed ? 'Allowed' : 'Not Allowed'}
    </Badge>
  </div>
);
