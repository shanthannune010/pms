import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { properties, getPropertyTypeLabel } from '@/data/propertyData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/common/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { 
  ArrowLeft, Edit, Trash2, ExternalLink, MapPin, Home, 
  Users, DollarSign, Shield, Image as ImageIcon, Settings, 
  Calendar, Star, FileText, ChevronLeft, ChevronRight, X, Building2
} from 'lucide-react';
import { useToastContext } from '@/contexts/ToastContext';
import { EditPropertyModal } from './EditPropertyModal';
import { ImageManagementModal } from './ImageManagementModal';
import { DeletePropertyModal } from './DeletePropertyModal';

export const PropertyDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [activeTab, setActiveTab] = useState('details');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editSection, setEditSection] = useState('');
  const [editData, setEditData] = useState<any>(null);
  const [imageManagementOpen, setImageManagementOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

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

  const handleDelete = () => {
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    showToast('success', 'Property deleted successfully');
    navigate('/properties');
  };

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((currentImageIndex + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((currentImageIndex - 1 + property.images.length) % property.images.length);
  };

  const handleEdit = (section: string, data: any) => {
    setEditSection(section);
    setEditData(data);
    setEditModalOpen(true);
  };

  const handleSaveEdit = (data: any) => {
    // In a real app, this would update the property data
    console.log('Saving data:', data);
  };

  const handleViewScore = () => {
    showToast('info', 'Property score details');
  };

  const handleViewScoreSummary = () => {
    showToast('info', 'Property score summary');
  };

  const handleManageHomeowner = () => {
    showToast('info', 'Manage homeowner');
  };

  const handleSearchAccount = () => {
    showToast('info', 'Search for existing account');
  };

  const handleAddAccount = () => {
    showToast('info', 'Add new homeowner account');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="flex items-start gap-4 w-full sm:w-auto">
              <Button variant="ghost" size="sm" onClick={() => navigate('/properties')} className="flex-shrink-0">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-foreground truncate">{property.name}</h1>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {property.location.city}, {property.location.state}
                  </span>
                  {property.tags.map(tag => (
                    <Badge key={tag} variant="default" className="text-xs">{tag}</Badge>
                  ))}
                </div>
                {property.status === 'unlisted' && (
                  <div className="mt-2 text-warning text-sm font-medium">
                    ⚠️ This property is not active!
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 w-full lg:w-auto">
              <Button variant="outline" size="sm" className="flex-1 sm:flex-initial">
                <ExternalLink className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">View on Website</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate(`/properties/${id}/edit`)} className="flex-1 sm:flex-initial">
                <Edit className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Edit</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleDelete} className="flex-1 sm:flex-initial text-danger hover:text-danger">
                <Trash2 className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="calendar">Calendar</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Property Images
                </h3>
                <Button variant="outline" size="sm" onClick={() => setImageManagementOpen(true)}>
                  Manage
                </Button>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {property.images.slice(0, 5).map((image, index) => (
                    <div 
                      key={index} 
                      className="aspect-video bg-muted rounded-lg overflow-hidden cursor-pointer group"
                      onClick={() => openLightbox(index)}
                    >
                      <img 
                        src={image} 
                        alt={`Property ${index + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" 
                      />
                    </div>
                  ))}
                  {property.images.length > 5 && (
                    <div 
                      className="aspect-video bg-muted rounded-lg overflow-hidden cursor-pointer group relative"
                      onClick={() => setImageManagementOpen(true)}
                    >
                      <img 
                        src={property.images[5]} 
                        alt="Property 6" 
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span className="text-white font-semibold text-lg">+{property.images.length - 5}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Property Information */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Home className="w-5 h-5" />
                  Property Information
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Property Information', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DetailItem label="Property Name" value={property.name} />
                  <DetailItem label="Property Type" value={getPropertyTypeLabel(property.propertyType)} />
                  <DetailItem label="Listing Type" value={property.listingType === 'entire_home' ? 'Entire Home' : 'Private Room'} />
                  <DetailItem label="Property Size" value={`${property.propertySize} ${property.propertySizeUnit}`} />
                  <DetailItem label="Occupancy" value={`${property.occupancy} guests`} />
                  <DetailItem label="Check-in" value={`${property.policies.checkIn.startTime} - ${property.policies.checkIn.endTime}`} />
                  <DetailItem label="Check-out" value={property.policies.checkOut.time} />
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Location
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Location', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <p className="text-foreground">{property.location.street || 'Undefined'}</p>
                  <p className="text-foreground">
                    {property.location.city}, {property.location.state} {property.location.zipCode || ''}
                  </p>
                  <p className="text-foreground">{property.location.country}</p>
                  {property.location.latitude && property.location.longitude && (
                    <p className="text-sm text-muted-foreground">
                      Coordinates: {property.location.latitude.toFixed(4)}, {property.location.longitude.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Rooms & Beds */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Rooms & Beds
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Rooms & Beds', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {property.rooms.length > 0 ? property.rooms.map((room) => (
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
                  )) : <p className="text-muted-foreground">Undefined</p>}
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Amenities
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Amenities', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {property.amenities.length > 0 ? property.amenities.map((amenity, index) => (
                    <Badge key={index} variant="default" className="text-xs">
                      {amenity}
                    </Badge>
                  )) : <p className="text-muted-foreground">Undefined</p>}
                </div>
              </div>
            </div>

            {/* Pricing & Availability */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Pricing & Availability
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Pricing & Availability', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <DetailItem label="Weekday Price" value={`$${property.pricing.weekdayPrice}/night`} />
                  <DetailItem label="Weekend Price" value={`$${property.pricing.weekendPrice}/night`} />
                  <DetailItem label="Cleaning Fee" value={`$${property.pricing.cleaningFee}`} />
                  <DetailItem label="Security Deposit" value={`$${property.pricing.securityDeposit}`} />
                  <DetailItem label="Min Stay" value={`${property.availability.minStay} nights`} />
                  <DetailItem label="Max Stay" value={`${property.availability.maxStay} nights`} />
                  <DetailItem label="Booking Type" value={property.availability.bookingCategory === 'instant' ? 'Instant Booking' : 'Request to Book'} />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Description
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Description', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Title</h4>
                  <p className="text-muted-foreground">{property.description?.title || 'Undefined'}</p>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">Summary</h4>
                  <p className="text-muted-foreground">{property.description?.summary || 'Undefined'}</p>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">The Space</h4>
                  <p className="text-muted-foreground">{property.description?.space || 'Undefined'}</p>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">The Neighborhood</h4>
                  <p className="text-muted-foreground">{property.description?.neighborhood || 'Undefined'}</p>
                </div>
              </div>
            </div>

            {/* Policies */}
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Policies
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Policies', property)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-3">House Rules</h4>
                  <div className="space-y-2">
                    <RuleItem label="Children" allowed={property.policies.houseRules.suitableForChildren} />
                    <RuleItem label="Infants" allowed={property.policies.houseRules.suitableForInfants} />
                    <RuleItem label="Pets" allowed={property.policies.houseRules.allowPets} />
                    <RuleItem label="Smoking" allowed={property.policies.houseRules.allowSmoking} />
                    <RuleItem label="Parties" allowed={property.policies.houseRules.allowParties} />
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Cancellation Policy</h4>
                  <p className="text-muted-foreground capitalize">{property.policies.cancellation.type.replace('_', ' ')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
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
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Property Score
              </h3>
              <div className="text-center mb-3">
                <div className="text-5xl font-bold text-primary mb-1">{property.score}</div>
                <div className="text-sm text-muted-foreground">out of 100</div>
              </div>
              <p className="text-sm text-center mb-3">
                <span className={`font-medium ${
                  property.score >= 80 ? 'text-success' : 
                  property.score >= 60 ? 'text-warning' : 
                  'text-danger'
                }`}>
                  Your property content is {property.score >= 80 ? 'Excellent' : property.score >= 60 ? 'Good' : 'Bad'}
                </span>
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={handleViewScore}>View</Button>
                <Button variant="outline" size="sm" className="flex-1" onClick={handleViewScoreSummary}>View Summary</Button>
              </div>
            </div>

            {/* Homeowner Card */}
            <div className="bg-card border border-border rounded-lg p-4">
              <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Homeowner
              </h3>
              {property.ownerId ? (
                <div className="space-y-2">
                  <p className="text-sm text-foreground">Owner ID: {property.ownerId}</p>
                  <Button variant="outline" size="sm" className="w-full" onClick={handleManageHomeowner}>
                    Manage
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground mb-3">No homeowner assigned</p>
                  <Button variant="outline" size="sm" className="w-full mb-2" onClick={handleSearchAccount}>
                    Search Existing Account
                  </Button>
                  <Button variant="outline" size="sm" className="w-full" onClick={handleAddAccount}>
                    Add New Account
                  </Button>
                </div>
              )}
            </div>

            {/* Legal Info */}
            <div className="bg-card border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">Legal Information</h3>
                <Button variant="ghost" size="sm" onClick={() => handleEdit('Legal Information', property)}>
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-2 text-sm">
                <DetailItem label="Legal Entity" value={property.legalEntity || '-'} />
                <DetailItem label="Rental Agreement" value={property.rentalAgreement || '-'} />
                <DetailItem label="Registration #" value={property.registrationNumber || '-'} />
                {property.registrationIssueDate && (
                  <DetailItem label="Issue Date" value={property.registrationIssueDate} />
                )}
                {property.registrationJurisdiction && (
                  <DetailItem label="Jurisdiction" value={property.registrationJurisdiction} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
          <img
            src={property.images[currentImageIndex]}
            alt={`Property ${currentImageIndex + 1}`}
            className="max-w-full max-h-[90vh] object-contain"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
          {currentImageIndex + 1} / {property.images.length}
        </div>
      </div>
    )}

      {/* Edit Modal */}
      <EditPropertyModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        section={editSection}
        data={editData}
        onSave={handleSaveEdit}
      />

      {/* Image Management Modal */}
      <ImageManagementModal
        isOpen={imageManagementOpen}
        onClose={() => setImageManagementOpen(false)}
        images={property.images}
      />

      {/* Delete Confirmation Modal */}
      <DeletePropertyModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        propertyName={property.name}
        connectedChannels={property.connectedChannels}
      />
    </div>
  );
};

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div>
    <p className="text-sm text-muted-foreground">{label}</p>
    <p className="text-foreground font-medium">{value}</p>
  </div>
);

const RuleItem: React.FC<{ label: string; allowed: boolean }> = ({ label, allowed }) => (
  <div className="flex items-center justify-between text-sm">
    <span className="text-foreground">{label}</span>
    <Badge variant={allowed ? 'success' : 'danger'} className="text-xs">
      {allowed ? 'Allowed' : 'Not Allowed'}
    </Badge>
  </div>
);
