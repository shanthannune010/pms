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

  return (
    <div className="min-h-screen bg-background pb-8 overflow-x-hidden w-full max-w-full">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="w-full px-2 sm:px-6 lg:px-8 py-2 sm:py-4">
          <div className="flex flex-col gap-2 sm:gap-4">
            <div className="flex items-center gap-1.5 w-full">
              <Button variant="ghost" size="sm" onClick={() => navigate('/properties')} className="flex-shrink-0 px-1.5 sm:px-2">
                <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5 sm:mr-1" />
                <span className="text-xs sm:text-sm">Back</span>
              </Button>
              <div className="flex-1 min-w-0">
                <h1 className="text-sm sm:text-2xl font-bold text-foreground truncate">{property.name}</h1>
                <div className="flex items-center gap-1 mt-0.5 sm:mt-1 flex-wrap">
                  <span className="text-xs sm:text-sm text-muted-foreground flex items-center gap-0.5 sm:gap-1">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                    <span className="truncate">{property.location.city}, {property.location.state}</span>
                  </span>
                </div>
                {property.status === 'unlisted' && (
                  <div className="mt-1 text-warning text-xs sm:text-sm font-medium">
                    ⚠️ This property is not active!
                  </div>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {property.tags.map(tag => (
                <Badge key={tag} variant="default" className="text-xs px-1.5 py-0.5">{tag}</Badge>
              ))}
            </div>
            <div className="flex gap-1.5 sm:gap-2 w-full">
              <Button variant="outline" size="sm" className="flex-1 text-xs sm:text-sm px-1.5 sm:px-3 min-w-0">
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5 sm:mr-1 flex-shrink-0" />
                <span className="hidden xs:inline truncate">View</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate(`/properties/${id}/edit`)} className="flex-1 text-xs sm:text-sm px-1.5 sm:px-3 min-w-0">
                <Edit className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5 sm:mr-1 flex-shrink-0" />
                <span className="hidden xs:inline truncate">Edit</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleDelete} className="flex-1 text-xs sm:text-sm px-1.5 sm:px-3 text-danger hover:text-danger min-w-0">
                <Trash2 className="w-3 h-3 sm:w-4 sm:h-4 mr-0.5 sm:mr-1 flex-shrink-0" />
                <span className="hidden xs:inline truncate">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-card border-b border-border overflow-x-auto">
        <div className="w-full">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start min-w-max px-2 sm:px-6 lg:px-8 gap-1">
              <TabsTrigger value="details" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Details</TabsTrigger>
              <TabsTrigger value="settings" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Settings</TabsTrigger>
              <TabsTrigger value="calendar" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Calendar</TabsTrigger>
              <TabsTrigger value="bookings" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Bookings</TabsTrigger>
              <TabsTrigger value="reviews" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Reviews</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <div className="w-full px-0 sm:px-6 lg:px-8 py-3 sm:py-8">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-0 sm:gap-6 w-full">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-2 sm:space-y-6 w-full min-w-0 px-2 sm:px-0">
            {/* Image Gallery */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <ImageIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Property Images</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => setImageManagementOpen(true)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  Manage
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-4 w-full">
                  {property.images.slice(0, 6).map((image, index) => (
                    <div 
                      key={index} 
                      className="aspect-video bg-muted rounded-lg overflow-hidden cursor-pointer group relative"
                      onClick={() => openLightbox(index)}
                    >
                      <img 
                        src={image} 
                        alt={`Property ${index + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" 
                      />
                      {/* Overlay on last image if there are more */}
                      {index === 5 && property.images.length > 6 && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                          <span className="text-white text-2xl font-bold">
                            +{property.images.length - 6}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Property Information */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <Home className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Property Information</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Property Information', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 w-full">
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
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <MapPin className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Location</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Location', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="space-y-1.5 sm:space-y-2 w-full break-words">
                  <p className="text-sm sm:text-base text-foreground break-words">{property.location.street || 'Undefined'}</p>
                  <p className="text-sm sm:text-base text-foreground break-words">
                    {property.location.city}, {property.location.state} {property.location.zipCode || ''}
                  </p>
                  <p className="text-sm sm:text-base text-foreground break-words">{property.location.country}</p>
                  {property.location.latitude && property.location.longitude && (
                    <p className="text-xs sm:text-sm text-muted-foreground break-words">
                      Coordinates: {property.location.latitude.toFixed(4)}, {property.location.longitude.toFixed(4)}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Rooms & Beds */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <Users className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Rooms & Beds</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Rooms & Beds', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="space-y-2 sm:space-y-3 w-full">
                  {property.rooms.length > 0 ? property.rooms.map((room) => (
                    <div key={room.id} className="border border-border rounded-lg p-2 sm:p-4 w-full">
                      <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                        <h4 className="font-semibold text-xs sm:text-base text-foreground truncate min-w-0">{room.name}</h4>
                        <Badge variant={room.isShared ? 'warning' : 'default'} className="flex-shrink-0 text-xs whitespace-nowrap px-1.5 py-0.5">
                          {room.isShared ? 'Shared' : 'Private'}
                        </Badge>
                      </div>
                      {room.beds && room.beds.length > 0 && (
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {room.beds.length} bed(s)
                        </p>
                      )}
                    </div>
                  )) : <p className="text-xs sm:text-sm text-muted-foreground">Undefined</p>}
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <Settings className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Amenities</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Amenities', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="flex flex-wrap gap-1 sm:gap-2 w-full">
                  {property.amenities.length > 0 ? property.amenities.map((amenity, index) => (
                    <Badge key={index} variant="default" className="text-xs break-words max-w-full px-1.5 py-0.5">
                      {amenity}
                    </Badge>
                  )) : <p className="text-xs sm:text-sm text-muted-foreground">Undefined</p>}
                </div>
              </div>
            </div>

            {/* Pricing & Availability */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <DollarSign className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Pricing & Availability</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Pricing & Availability', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 w-full">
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
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <FileText className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Description</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Description', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 space-y-2 sm:space-y-4 w-full">
                <div className="w-full min-w-0">
                  <h4 className="font-medium text-xs sm:text-base text-foreground mb-1 sm:mb-2">Title</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground break-words">{property.description?.title || 'Undefined'}</p>
                </div>
                <div className="w-full min-w-0">
                  <h4 className="font-medium text-xs sm:text-base text-foreground mb-1 sm:mb-2">Summary</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground break-words">{property.description?.summary || 'Undefined'}</p>
                </div>
                <div className="w-full min-w-0">
                  <h4 className="font-medium text-xs sm:text-base text-foreground mb-1 sm:mb-2">The Space</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground break-words">{property.description?.space || 'Undefined'}</p>
                </div>
                <div className="w-full min-w-0">
                  <h4 className="font-medium text-xs sm:text-base text-foreground mb-1 sm:mb-2">The Neighborhood</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground break-words">{property.description?.neighborhood || 'Undefined'}</p>
                </div>
              </div>
            </div>

            {/* Policies */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg overflow-hidden w-full">
              <div className="p-2 sm:p-4 border-b border-border flex items-center justify-between gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <Shield className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Policies</span>
                </h3>
                <Button variant="outline" size="sm" onClick={() => handleEdit('Policies', property)} className="flex-shrink-0 text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="p-2 sm:p-4 space-y-2 sm:space-y-4 w-full">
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
          <div className="space-y-2 sm:space-y-6 w-full min-w-0 px-2 sm:px-0">
            {/* Status Card */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg p-2 sm:p-4 w-full">
              <div className="flex items-center justify-between mb-2 gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground truncate min-w-0">Status</h3>
                <Button variant="ghost" size="sm" onClick={() => handleEdit('Status', property)} className="flex-shrink-0 p-1 sm:p-2">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="flex items-center justify-between gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                <span className="text-xs sm:text-sm text-muted-foreground truncate min-w-0">Current Status</span>
                <Badge variant={property.status === 'listed' ? 'success' : 'default'} className="text-xs flex-shrink-0 whitespace-nowrap px-1.5 py-0.5">
                  {property.status === 'listed' ? 'Listed' : 'Unlisted'}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground break-words">Last updated: {property.lastUpdated}</p>
            </div>

            {/* Property Score Card */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg p-2 sm:p-4 w-full">
              <h3 className="font-semibold text-xs sm:text-base text-foreground mb-2 flex items-center gap-1.5 sm:gap-2 truncate">
                <Star className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                <span className="truncate">Property Score</span>
              </h3>
              <div className="text-center mb-2">
                <div className="text-3xl sm:text-5xl font-bold text-primary mb-0.5 sm:mb-1">{property.score}</div>
                <div className="text-xs sm:text-sm text-muted-foreground">out of 100</div>
              </div>
              <p className="text-xs sm:text-sm text-center mb-2">
                <span className={`font-medium ${
                  property.score >= 80 ? 'text-success' : 
                  property.score >= 60 ? 'text-warning' : 
                  'text-danger'
                }`}>
                  Your property content is {property.score >= 80 ? 'Excellent' : property.score >= 60 ? 'Good' : 'Bad'}
                </span>
              </p>
              <div className="flex gap-1.5 sm:gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs px-2" onClick={handleViewScore}>View</Button>
                <Button variant="outline" size="sm" className="flex-1 text-xs px-2" onClick={handleViewScoreSummary}>Summary</Button>
              </div>
            </div>

            {/* Homeowner Card */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg p-2 sm:p-4 w-full">
              <div className="flex items-center justify-between mb-2 gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground flex items-center gap-1.5 sm:gap-2 truncate min-w-0">
                  <Building2 className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
                  <span className="truncate">Homeowner</span>
                </h3>
                <Button variant="ghost" size="sm" onClick={() => handleEdit('Homeowner', property)} className="flex-shrink-0 p-1 sm:p-2">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              {property.ownerId ? (
                <div className="space-y-1 w-full min-w-0">
                  <p className="text-xs sm:text-sm text-foreground break-words overflow-wrap">Owner ID: {property.ownerId}</p>
                  <p className="text-xs text-muted-foreground break-words overflow-wrap">email@domain.com</p>
                </div>
              ) : (
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-muted-foreground">No homeowner assigned</p>
                </div>
              )}
            </div>

            {/* Legal Info */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg p-2 sm:p-4 w-full">
              <div className="flex items-center justify-between mb-2 gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground truncate min-w-0">Legal Information</h3>
                <Button variant="ghost" size="sm" onClick={() => handleEdit('Legal Information', property)} className="flex-shrink-0 p-1 sm:p-2">
                  <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </div>
              <div className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm w-full min-w-0">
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
  <div className="min-w-0">
    <p className="text-xs text-muted-foreground">{label}</p>
    <p className="text-xs sm:text-sm text-foreground font-medium break-words">{value}</p>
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
