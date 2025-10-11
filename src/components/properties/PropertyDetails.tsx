import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { properties, Property, getPropertyTypeLabel } from '@/data/propertyData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/common/Badge';
import { ArrowLeft, Edit, Trash2, ExternalLink, MapPin, Home, Users, DollarSign, Calendar, Shield, Image as ImageIcon, Settings } from 'lucide-react';
import { useToastContext } from '@/contexts/ToastContext';

export const PropertyDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [expandedSections, setExpandedSections] = useState<string[]>(['images', 'details']);

  const property = properties.find(p => p.id === id);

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
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.images.slice(0, 6).map((image, index) => (
                  <div key={index} className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img src={image} alt={`Property ${index + 1}`} className="w-full h-full object-cover" />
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
