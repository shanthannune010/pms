import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Property, getPropertyTypeLabel } from '@/data/propertyData';
import { workingSupabaseService, WorkingPropertyData } from '@/lib/workingSupabaseService';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/common/Badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  ArrowLeft, Edit, Trash2, ExternalLink, MapPin, Home, 
  Users, DollarSign, Shield, Image as ImageIcon, Settings, 
  Calendar, Star, FileText, ChevronLeft, ChevronRight, X, Building2, CheckCircle, AlertCircle
} from 'lucide-react';
import { useToastContext } from '@/contexts/ToastContext';
import { EditPropertyModal } from './EditPropertyModal';
import { ImageManagementModal } from './ImageManagementModal';
import { DeletePropertyModal } from './DeletePropertyModal';
import { SettingsStep } from './SettingsStep';
import { BookingsList } from './BookingsList';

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
  const [statusToggleOpen, setStatusToggleOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState<'listed' | 'unlisted'>('listed');
  const [scoreModalOpen, setScoreModalOpen] = useState(false);
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);

  // Transform WorkingPropertyData to Property format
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
        arrival: {
          entryMethod: data.early_method || 'Door code',
          backupEntryMethod: data.backup_entry_method,
          additionalInstructions: data.additional_instructions,
          luggageStorage: data.luggage_storage,
          checkoutInstructions: data.check_out_instructions,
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
      description: {
        title: data.title || '',
        summary: data.summary || '',
        space: data.space || '',
        neighborhood: data.neighborhood || '',
      },
      status: data.active_status ? 'listed' : 'unlisted',
      cleaningStatus: 'clean', // Default value since it's not in WorkingPropertyData
      connectedChannels: [], // Default empty array
      nickname: data.nickname,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      score: 0, // Default value
      homeowner: {
        firstName: data.homeowner_first_name,
        lastName: data.homeowner_last_name,
        email: data.homeowner_email,
        phone: data.homeowner_phone,
        notes: data.homeowner_notes,
      },
      legalEntity: data.legal_entity,
      rentalAgreement: data.rental_agreement,
      registrationNumber: data.registration_number,
      registrationIssueDate: data.registration_issue_date,
      registrationJurisdiction: data.registration_jurisdiction,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
    };
  };

  // Fetch property data from Supabase
  const fetchPropertyData = async () => {
    if (!id) {
      setError('No property ID provided');
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      console.log('PropertyDetailsPage: Fetching property details for:', id);
      // Add a small retry mechanism for newly created properties
      let retries = 3;
      let result;
      
      while (retries > 0) {
        result = await workingSupabaseService.getPropertyById(id);
        if (result.success && result.property) {
          break;
        }
        if (retries > 1) {
          // Wait a bit before retrying (property might still be saving)
          await new Promise(resolve => setTimeout(resolve, 500));
        }
        retries--;
      }
      
      if (result && result.success && result.property) {
        console.log('PropertyDetailsPage: Property details fetched successfully:', result.property);
        const transformedProperty = transformPropertyData(result.property);
        console.log('PropertyDetailsPage: Transformed property details:', transformedProperty);
        setProperty(transformedProperty);
      } else {
        console.error('PropertyDetailsPage: Failed to fetch property details:', result?.error);
        setError(result?.error || 'Failed to fetch property details. The property may still be saving. Please try again.');
      }
    } catch (err) {
      console.error('PropertyDetailsPage: Error fetching property details:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  // Refresh property data without loading state (for modal updates)
  const refreshPropertyData = async () => {
    if (!id) return;
    
    try {
      console.log('PropertyDetailsPage: Refreshing property data for:', id);
      const result = await workingSupabaseService.getPropertyById(id);
      
      if (result.success && result.property) {
        console.log('PropertyDetailsPage: Property data refreshed successfully:', result.property);
        const transformedProperty = transformPropertyData(result.property);
        console.log('PropertyDetailsPage: Transformed refreshed property:', transformedProperty);
        setProperty(transformedProperty);
      } else {
        console.error('PropertyDetailsPage: Failed to refresh property data:', result.error);
      }
    } catch (err) {
      console.error('PropertyDetailsPage: Error refreshing property data:', err);
    }
  };

  useEffect(() => {
    fetchPropertyData();
  }, [id]);

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Loading Property...</h2>
          <p className="text-muted-foreground">Please wait while we fetch the property details.</p>
        </div>
      </div>
    );
  }

  // Error state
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

  // Property not found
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

  const confirmDelete = async () => {
    if (!property?.id) {
      showToast('error', 'No property ID found');
      return;
    }

    setDeleting(true);
    try {
      console.log('PropertyDetailsPage: Deleting property:', property.id);
      const result = await workingSupabaseService.deleteProperty(property.id);
      
      if (result.success) {
        console.log('PropertyDetailsPage: Property deleted successfully');
    showToast('success', 'Property deleted successfully');
    navigate('/properties');
      } else {
        console.error('PropertyDetailsPage: Failed to delete property:', result.error);
        showToast('error', result.error || 'Failed to delete property');
      }
    } catch (err) {
      console.error('PropertyDetailsPage: Error deleting property:', err);
      showToast('error', err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setDeleting(false);
    }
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

  const handleSaveEdit = async (data: any) => {
    if (!property?.id) {
      showToast('error', 'No property ID found');
      return;
    }

    setSaving(true);
    try {
      console.log('PropertyDetailsPage: Saving edit data:', data);
      
      // Transform the data to match WorkingPropertyData format
      const updates: Partial<WorkingPropertyData> = {};
      
      // Map the edited data to Supabase fields based on the section
      if (editSection === 'Property Information') {
        updates.property_name = data.name;
        updates.property_type = data.propertyType;
        updates.listing_type = data.listingType;
        updates.property_size = data.propertySize;
        updates.unit = data.propertySizeUnit;
        updates.occupancy = data.occupancy;
      } else if (editSection === 'Location') {
        updates.street = data.location?.street;
        updates.city = data.location?.city;
        updates.state = data.location?.state;
        updates.country = data.location?.country;
        updates.zipcode = data.location?.zipCode ? parseFloat(data.location.zipCode) : undefined;
        updates.latitude = data.location?.latitude;
        updates.longitude = data.location?.longitude;
      } else if (editSection === 'Pricing & Availability') {
        updates.weekday_price = data.pricing?.weekdayPrice;
        updates.weekend_price = data.pricing?.weekendPrice;
        updates.cleaning_fee = data.pricing?.cleaningFee;
        updates.security_deposit = data.pricing?.securityDeposit;
        updates.min_stay = data.availability?.minStay;
        updates.max_stay = data.availability?.maxStay;
      } else if (editSection === 'Rooms & Beds') {
        // Handle rooms data - convert to comma-separated strings for Supabase
        if (data.rooms && data.rooms.length > 0) {
          const firstRoom = data.rooms[0]; // Assuming single room for now
          updates.room_type = firstRoom.type;
          updates.room_name = firstRoom.name;
          updates.shared_room = firstRoom.isShared;
          if (firstRoom.beds && firstRoom.beds.length > 0) {
            updates.bed_type = firstRoom.beds.map((bed: any) => bed.type);
          }
        }
      } else if (editSection === 'Amenities') {
        // Convert amenities array to comma-separated string
        updates.popular_amenities = data.amenities || [];
      } else if (editSection === 'Description') {
        // Handle description fields
        updates.title = data.description?.title;
        updates.summary = data.description?.summary;
        updates.space = data.description?.space;
        updates.neighborhood = data.description?.neighborhood;
      } else if (editSection === 'Policies') {
        updates.check_in_start = data.policies?.checkIn?.startTime;
        updates.check_in_end = data.policies?.checkIn?.endTime;
        updates.check_out = data.policies?.checkOut?.time;
        updates.suitable_for_children = data.policies?.houseRules?.suitableForChildren;
        updates.suitable_for_infants = data.policies?.houseRules?.suitableForInfants;
        updates.allow_pets = data.policies?.houseRules?.allowPets;
        updates.allow_smoking = data.policies?.houseRules?.allowSmoking;
        updates.allow_parties = data.policies?.houseRules?.allowParties;
        updates.quiet_place = data.policies?.houseRules?.quietTime;
        updates.guests_minimum_age = data.policies?.houseRules?.minGuestAge;
        updates.additional_house_rules = data.policies?.houseRules?.additionalRules;
        updates.policy_type = data.policies?.cancellation?.type;
        updates.cancellation_fee = data.policies?.cancellation?.fee;
        updates.manual_reservations = data.policies?.cancellation?.applyToManual;
      } else if (editSection === 'Homeowner') {
        // Handle homeowner fields
        updates.homeowner_first_name = data.homeowner?.firstName;
        updates.homeowner_last_name = data.homeowner?.lastName;
        updates.homeowner_email = data.homeowner?.email;
        updates.homeowner_phone = data.homeowner?.phone;
        updates.homeowner_notes = data.homeowner?.notes;
      } else if (editSection === 'Legal Information') {
        // Handle legal information fields
        updates.legal_entity = data.legalEntity;
        updates.rental_agreement = data.rentalAgreement;
        updates.registration_number = data.registrationNumber;
        updates.registration_issue_date = data.registrationIssueDate;
        updates.registration_jurisdiction = data.registrationJurisdiction;
      }
      
      console.log('PropertyDetailsPage: Updates to save:', updates);
      
      // Save to Supabase
      const result = await workingSupabaseService.updateProperty(property.id, updates);
      
      if (result.success) {
        console.log('PropertyDetailsPage: Successfully saved edit data');
        showToast('success', `${editSection} updated successfully`);
        
        // Refresh property data
        await fetchPropertyData();
        
        // Close the edit modal
        setEditModalOpen(false);
      } else {
        console.error('PropertyDetailsPage: Failed to save edit data:', result.error);
        showToast('error', result.error || 'Failed to save changes');
      }
    } catch (err) {
      console.error('PropertyDetailsPage: Error saving edit data:', err);
      showToast('error', err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setSaving(false);
    }
  };

  const handleStatusToggle = (checked: boolean) => {
    setPendingStatus(checked ? 'listed' : 'unlisted');
    setStatusToggleOpen(true);
  };

  const confirmStatusChange = () => {
    showToast('success', `Property ${pendingStatus === 'listed' ? 'listed' : 'unlisted'} successfully`);
    setStatusToggleOpen(false);
  };

  const getPropertyCompleteness = () => {
    const sections = [
      { name: 'Property Information', complete: !!(property.name && property.propertyType) },
      { name: 'Location', complete: !!(property.location.city && property.location.state) },
      { name: 'Rooms & Beds', complete: property.rooms.length > 0 },
      { name: 'Amenities', complete: property.amenities.length > 0 },
      { name: 'Pricing', complete: !!(property.pricing.weekdayPrice && property.pricing.weekendPrice) },
      { name: 'Description', complete: !!(property.description?.title && property.description?.summary) },
      { name: 'Images', complete: property.images.length >= 5 },
      { name: 'Policies', complete: !!(property.policies.checkIn && property.policies.checkOut) },
      { name: 'Legal Info', complete: !!(property.legalEntity || property.registrationNumber) },
    ];
    
    const completeCount = sections.filter(s => s.complete).length;
    const totalCount = sections.length;
    const calculatedScore = Math.round((completeCount / totalCount) * 100);
    
    return { sections, completeCount, totalCount, calculatedScore };
  };

  return (
    <div className="min-h-screen bg-background pb-8 overflow-x-hidden w-full max-w-full">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="w-full px-2 sm:px-6 lg:px-8 py-2 sm:py-4">
          <div className="flex flex-col gap-2 sm:gap-4">
            {/* Mobile: Back Button */}
            <div className="flex sm:hidden items-center gap-1.5 w-full">
              <Button variant="ghost" size="sm" onClick={() => navigate('/properties')} className="flex-shrink-0 px-1.5">
                <ArrowLeft className="w-3 h-3 mr-0.5" />
                <span className="text-xs">Back</span>
              </Button>
            </div>
            
            {/* Desktop: Back + Title + Buttons in one row */}
            <div className="hidden sm:flex items-center gap-3 w-full">
              <Button variant="ghost" size="sm" onClick={() => navigate('/properties')} className="flex-shrink-0">
                <ArrowLeft className="w-4 h-4 mr-1" />
                <span className="text-sm">Back</span>
              </Button>
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-foreground truncate">{property.name}</h1>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <Button variant="outline" size="sm">
                  <ExternalLink className="w-4 h-4 mr-1" />
                  Property Lookbook
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigate(`/properties/${id}/edit`)}>
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" onClick={handleDelete} className="text-danger hover:text-danger">
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>

            {/* Mobile: Title */}
            <div className="sm:hidden flex-1 min-w-0">
              <h1 className="text-sm font-bold text-foreground truncate">{property.name}</h1>
              <div className="flex items-center gap-1 mt-0.5 flex-wrap">
                <span className="text-xs text-muted-foreground flex items-center gap-0.5">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{property.location.city}, {property.location.state}</span>
                </span>
              </div>
              {property.status === 'unlisted' && (
                <div className="mt-1 text-warning text-xs font-medium">
                  ⚠️ This property is not active!
                </div>
              )}
            </div>

            {/* Desktop: Location */}
            <div className="hidden sm:flex items-center gap-1">
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{property.location.city}, {property.location.state}</span>
              </span>
              {property.status === 'unlisted' && (
                <div className="ml-4 text-warning text-sm font-medium">
                  ⚠️ This property is not active!
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-1 sm:gap-2">
              {property.tags.map(tag => (
                <Badge key={tag} variant="default" className="text-xs px-1.5 py-0.5">{tag}</Badge>
              ))}
            </div>

            {/* Mobile: Action Buttons */}
            <div className="flex sm:hidden gap-1.5 w-full">
              <Button variant="outline" size="sm" className="flex-1 text-xs px-1.5 min-w-0">
                <ExternalLink className="w-3 h-3 mr-0.5 flex-shrink-0" />
                <span className="hidden xs:inline truncate">View</span>
              </Button>
              <Button variant="outline" size="sm" onClick={() => navigate(`/properties/${id}/edit`)} className="flex-1 text-xs px-1.5 min-w-0">
                <Edit className="w-3 h-3 mr-0.5 flex-shrink-0" />
                <span className="hidden xs:inline truncate">Edit</span>
              </Button>
              <Button variant="outline" size="sm" onClick={handleDelete} className="flex-1 text-xs px-1.5 text-danger hover:text-danger min-w-0">
                <Trash2 className="w-3 h-3 mr-0.5 flex-shrink-0" />
                <span className="hidden xs:inline truncate">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="bg-card border-b border-border overflow-x-auto">
          <div className="w-full">
            <TabsList className="w-full justify-start min-w-max px-2 sm:px-6 lg:px-8 gap-1">
              <TabsTrigger value="details" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Details</TabsTrigger>
              <TabsTrigger value="settings" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Settings</TabsTrigger>
              <TabsTrigger value="calendar" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Calendar</TabsTrigger>
              <TabsTrigger value="bookings" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Bookings</TabsTrigger>
              <TabsTrigger value="reviews" className="text-xs sm:text-sm whitespace-nowrap px-2 sm:px-3">Reviews</TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="w-full px-0 sm:px-6 lg:px-8 py-3 sm:py-8">
          <TabsContent value="details" className="mt-0">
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
                  {(() => {
                    // Sort images to show cover image first
                    const sortedImages = [...property.images];
                    const coverImageIndex = property.coverImage ? property.images.indexOf(property.coverImage) : -1;
                    
                    if (coverImageIndex > 0) {
                      // Move cover image to front
                      sortedImages.splice(coverImageIndex, 1);
                      sortedImages.unshift(property.coverImage);
                    }
                    
                    return sortedImages.slice(0, 6).map((image, index) => {
                      const originalIndex = property.images.indexOf(image);
                    const isLastVisible = index === 5 && property.images.length > 6;
                      const isCoverImage = property.coverImage === image;
                      
                    return (
                      <div 
                          key={originalIndex} 
                        className="aspect-video bg-muted rounded-lg overflow-hidden cursor-pointer group relative"
                          onClick={() => openLightbox(originalIndex)}
                      >
                        <img 
                          src={image} 
                            alt={`Property ${originalIndex + 1}`} 
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105" 
                        />
                          {isCoverImage && (
                            <div className="absolute top-2 left-2">
                              <Badge variant="success" className="text-xs flex items-center gap-1">
                                <Star className="w-3 h-3 fill-current" />
                                Cover
                              </Badge>
                            </div>
                          )}
                        {isLastVisible && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="text-white text-2xl font-bold">
                              +{property.images.length - 6}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                    });
                  })()}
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
              <div className="flex items-center justify-between mb-3 gap-1.5 sm:gap-2">
                <h3 className="font-semibold text-xs sm:text-base text-foreground truncate min-w-0">Status</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm text-foreground">List Property</span>
                  <Switch 
                    checked={property.status === 'listed'} 
                    onCheckedChange={handleStatusToggle}
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground truncate min-w-0">Current Status</span>
                  <Badge variant={property.status === 'listed' ? 'success' : 'default'} className="text-xs flex-shrink-0 whitespace-nowrap px-1.5 py-0.5">
                    {property.status === 'listed' ? 'Listed' : 'Unlisted'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground break-words">Last updated: {property.lastUpdated}</p>
              </div>
            </div>

            {/* Property Score Card */}
            <div className="bg-card border-0 sm:border border-border rounded-none sm:rounded-lg p-2 sm:p-4 w-full cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setScoreModalOpen(true)}>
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
              <p className="text-xs text-center text-muted-foreground">Click to view detailed breakdown</p>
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
              {property.homeowner?.firstName || property.homeowner?.lastName ? (
                <div className="space-y-1 w-full min-w-0">
                  <p className="text-xs sm:text-sm text-foreground break-words overflow-wrap">
                    {property.homeowner.firstName} {property.homeowner.lastName}
                  </p>
                  {property.homeowner.email && (
                    <p className="text-xs text-muted-foreground break-words overflow-wrap">{property.homeowner.email}</p>
                  )}
                  {property.homeowner.phone && (
                    <p className="text-xs text-muted-foreground break-words overflow-wrap">{property.homeowner.phone}</p>
                  )}
                  {property.homeowner.notes && (
                    <p className="text-xs text-muted-foreground break-words overflow-wrap">{property.homeowner.notes}</p>
                  )}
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
          </TabsContent>

          <TabsContent value="settings" className="mt-0">
            <SettingsStep propertyId={property?.id} />
          </TabsContent>

          <TabsContent value="calendar" className="mt-0">
            <div className="text-center py-12 text-muted-foreground">
              <p>Calendar view coming soon...</p>
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="mt-0">
            <BookingsList propertyId={property?.id} />
          </TabsContent>

          <TabsContent value="reviews" className="mt-0">
            <div className="text-center py-12 text-muted-foreground">
              <p>Reviews view coming soon...</p>
            </div>
          </TabsContent>
        </div>
      </Tabs>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronLeft className="w-12 h-12" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
          >
            <ChevronRight className="w-12 h-12" />
          </button>
          <div className="flex-1 flex items-center justify-center p-4">
            <img
              src={property.images[currentImageIndex]}
              alt={`Property ${currentImageIndex + 1}`}
              className="max-w-full max-h-[70vh] object-contain"
            />
          </div>
          <div className="bg-black/80 backdrop-blur-sm p-6 space-y-3">
            <div className="text-center text-white text-sm mb-4">
              {currentImageIndex + 1} / {property.images.length}
            </div>
            <div className="max-w-2xl mx-auto space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Category:</span>
                <Badge variant="default" className="text-xs">
                  {property.imageCategories?.[currentImageIndex] || 'Other'}
                </Badge>
                {property.coverImage === property.images[currentImageIndex] && (
                  <Badge variant="success" className="text-xs">Cover Image</Badge>
                )}
              </div>
              <div>
                <span className="text-sm text-gray-400">Description: </span>
                <span className="text-sm text-white">
                  {property.imageDescriptions?.[currentImageIndex] || 'No description available'}
                </span>
              </div>
            </div>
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
        loading={saving}
      />

      {/* Image Management Modal */}
      <ImageManagementModal
        isOpen={imageManagementOpen}
        onClose={async () => {
          setImageManagementOpen(false);
          // Refresh property data to reflect any changes made in the modal
          await refreshPropertyData();
        }}
        images={property.images}
        propertyId={property.id}
      />

      {/* Delete Confirmation Modal */}
      <DeletePropertyModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        propertyName={property.name}
        connectedChannels={property.connectedChannels}
        isLoading={deleting}
      />

      {/* Status Toggle Confirmation */}
      <Dialog open={statusToggleOpen} onOpenChange={setStatusToggleOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Status Change</DialogTitle>
            <DialogDescription>
              Are you sure you want to {pendingStatus === 'listed' ? 'list' : 'unlist'} this property?
              {pendingStatus === 'unlisted' && ' This will make it unavailable for bookings.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setStatusToggleOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirmStatusChange}>
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Property Score Modal */}
      <Dialog open={scoreModalOpen} onOpenChange={setScoreModalOpen}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-primary" />
              Property Score Breakdown
            </DialogTitle>
            <DialogDescription>
              Your property score is calculated based on the completeness of each section
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            {/* Score Summary */}
            <div className="bg-muted rounded-lg p-4 text-center">
              <div className="text-5xl font-bold text-primary mb-2">{property.score}</div>
              <div className="text-sm text-muted-foreground mb-3">out of 100</div>
              <div className="text-sm">
                <span className={`font-medium ${
                  property.score >= 80 ? 'text-success' : 
                  property.score >= 60 ? 'text-warning' : 
                  'text-danger'
                }`}>
                  {getPropertyCompleteness().completeCount} of {getPropertyCompleteness().totalCount} sections complete
                </span>
              </div>
            </div>

            {/* Section Breakdown */}
            <div className="space-y-2">
              <h4 className="font-semibold text-sm text-foreground mb-3">Section Status</h4>
              {getPropertyCompleteness().sections.map((section, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                  <span className="text-sm font-medium text-foreground">{section.name}</span>
                  <div className="flex items-center gap-2">
                    {section.complete ? (
                      <>
                        <Badge variant="success" className="text-xs">Complete</Badge>
                        <CheckCircle className="w-4 h-4 text-success" />
                      </>
                    ) : (
                      <>
                        <Badge variant="default" className="text-xs">Incomplete</Badge>
                        <AlertCircle className="w-4 h-4 text-muted-foreground" />
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Score Calculation */}
            <div className="bg-muted/50 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-sm text-foreground">How is the score calculated?</h4>
              <p className="text-xs text-muted-foreground">
                Score = (Complete Sections / Total Sections) × 100
              </p>
              <p className="text-xs text-muted-foreground">
                Current: ({getPropertyCompleteness().completeCount} / {getPropertyCompleteness().totalCount}) × 100 = {getPropertyCompleteness().calculatedScore}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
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
