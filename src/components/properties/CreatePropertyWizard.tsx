import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PropertyDetailsStep } from './steps/PropertyDetailsStep';
import { LocationStep } from './steps/LocationStep';
import { RoomsBedsStep } from './steps/RoomsBedsStep';
import { AmenitiesStep } from './steps/AmenitiesStep';
import { PricingStep } from './steps/PricingStep';
import { PoliciesStep } from './steps/PoliciesStep';
import { ImagesStepEnhanced } from './steps/ImagesStepEnhanced';
import { SettingsStep } from './steps/SettingsStep';
import { Property } from '@/data/propertyData';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '@/contexts/ToastContext';
import { addProperty } from '@/data/propertyData';
import { workingSupabaseService, WorkingPropertyData } from '@/lib/workingSupabaseService';
import { X, Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { PublishSuccessModal } from './PublishSuccessModal';

const steps = [
  { id: 1, title: 'Property Details', component: PropertyDetailsStep },
  { id: 2, title: 'Location', component: LocationStep },
  { id: 3, title: 'Rooms & Beds', component: RoomsBedsStep },
  { id: 4, title: 'Amenities', component: AmenitiesStep },
  { id: 5, title: 'Pricing & Availability', component: PricingStep },
  { id: 6, title: 'Policies', component: PoliciesStep },
  { id: 7, title: 'Images', component: ImagesStepEnhanced },
  { id: 8, title: 'Settings', component: SettingsStep },
];

interface CreatePropertyWizardProps {
  propertyId?: string;
}

export const CreatePropertyWizard: React.FC<CreatePropertyWizardProps> = ({ propertyId }) => {
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [showPublishSuccess, setShowPublishSuccess] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [fireworkStep, setFireworkStep] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [propertyData, setPropertyData] = useState<Partial<Property>>({
    name: '',
    listingType: 'entire_home',
    propertyType: 'apartment',
    rooms: [],
    amenities: [],
    images: [],
    tags: [],
    connectedChannels: [],
  });

  // Transform WorkingPropertyData to Property format
  const transformPropertyData = (data: WorkingPropertyData): Partial<Property> => {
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
        bookingCategory: data.manual_reservations ? 'request' : 'instant',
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
      cleaningStatus: 'clean',
      connectedChannels: [],
      nickname: data.nickname,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()) : [],
      score: 0,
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
    };
  };

  // Load existing property data when editing
  useEffect(() => {
    if (propertyId) {
      const loadPropertyData = async () => {
        setLoading(true);
        try {
          const result = await workingSupabaseService.getPropertyById(propertyId);
          if (result.success && result.property) {
            const transformedProperty = transformPropertyData(result.property);
            setPropertyData(transformedProperty);
            showToast('success', 'Property data loaded successfully');
          } else {
            showToast('error', result.error || 'Failed to load property data');
            navigate('/properties');
          }
        } catch (error) {
          console.error('Error loading property data:', error);
          showToast('error', 'Failed to load property data');
          navigate('/properties');
        } finally {
          setLoading(false);
        }
      };
      loadPropertyData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyId]);

  useEffect(() => {
    // Trigger firework animation when a step is completed
    if (completedSteps.includes(currentStep - 1) && currentStep > 1) {
      setFireworkStep(currentStep - 1);
      setTimeout(() => setFireworkStep(null), 800);
    }
  }, [completedSteps, currentStep]);

  const validateCurrentStep = (): boolean => {
    switch (currentStep) {
      case 1: // Property Details
        if (!propertyData.name?.trim()) {
          showToast('error', 'Property name is required');
          return false;
        }
        if (!propertyData.propertyType) {
          showToast('error', 'Property type is required');
          return false;
        }
        break;
      case 2: // Location
        if (!propertyData.location?.city?.trim()) {
          showToast('error', 'City is required');
          return false;
        }
        if (!propertyData.location?.state?.trim()) {
          showToast('error', 'State is required');
          return false;
        }
        if (!propertyData.location?.country?.trim()) {
          showToast('error', 'Country is required');
          return false;
        }
        break;
      case 3: // Rooms & Beds
        // Optional validation - can proceed without rooms
        break;
      case 4: // Amenities
        // Optional validation
        break;
      case 5: // Pricing
        if (!propertyData.pricing?.weekdayPrice || propertyData.pricing.weekdayPrice <= 0) {
          showToast('error', 'Weekday price is required');
          return false;
        }
        break;
      case 6: // Policies
        // Optional validation
        break;
      case 7: // Images
        // Optional validation - can proceed without images
        break;
      case 8: // Settings
        // Optional validation
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) {
      return;
    }
    if (currentStep < steps.length) {
      setCompletedSteps(prev => [...prev, currentStep]);
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    showToast('success', 'Draft saved successfully');
  };

  const handleExit = () => {
    setShowExitDialog(true);
  };

  const handleExitWithSave = () => {
    handleSaveDraft();
    navigate('/properties');
  };

  const handleExitWithoutSave = () => {
    navigate('/properties');
  };

  const handlePublish = async () => {
    try {
      setLoading(true);
      // Ensure we have the minimum required data
      if (!propertyData.name) {
        showToast('error', 'Property name is required');
        setLoading(false);
        return;
      }
      if (!propertyData.location?.city) {
        showToast('error', 'City is required');
        setLoading(false);
        return;
      }
      if (!propertyData.location?.state) {
        showToast('error', 'State is required');
        setLoading(false);
        return;
      }
      if (!propertyData.location?.country) {
        showToast('error', 'Country is required');
        setLoading(false);
        return;
      }

    const newProperty: Property = {
      ...propertyData as Property,
      id: propertyId || `prop-${Date.now()}`,
      status: propertyData.status || 'listed',
      cleaningStatus: propertyData.cleaningStatus || 'clean',
      score: propertyData.score || 75,
      createdDate: propertyData.createdDate || new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
        // Ensure arrays are initialized
        rooms: propertyData.rooms || [],
        amenities: propertyData.amenities || [],
        images: propertyData.images || [],
        tags: propertyData.tags || [],
        connectedChannels: propertyData.connectedChannels || [],
      };
      
      // Map Property interface to Supabase table structure
      const supabaseProperty = {
        property_name: newProperty.name,
        listing_type: newProperty.listingType,
        property_type: newProperty.propertyType,
        property_size: newProperty.propertySize,
        unit: newProperty.propertySizeUnit,
        occupancy: newProperty.occupancy,
        street: newProperty.location?.street,
        city: newProperty.location?.city,
        state: newProperty.location?.state,
        country: newProperty.location?.country,
        zipcode: newProperty.location?.zipCode ? parseInt(newProperty.location.zipCode) : undefined,
        latitude: newProperty.location?.latitude,
        longitude: newProperty.location?.longitude,
        room_type: newProperty.rooms?.length > 0 ? newProperty.rooms[0].type : undefined,
        room_name: newProperty.rooms?.length > 0 ? newProperty.rooms[0].name : undefined,
        shared_room: newProperty.rooms?.length > 0 ? newProperty.rooms[0].isShared : undefined,
        bed_type: newProperty.rooms?.flatMap(room => room.beds?.map(bed => bed.type) || []) || [],
        popular_amenities: newProperty.amenities || [],
        min_stay: newProperty.availability?.minStay,
        max_stay: newProperty.availability?.maxStay,
        weekday_price: newProperty.pricing?.weekdayPrice,
        weekend_price: newProperty.pricing?.weekendPrice,
        cleaning_fee: newProperty.pricing?.cleaningFee,
        security_deposit: newProperty.pricing?.securityDeposit,
        check_in_start: newProperty.policies?.checkIn?.startTime,
        check_in_end: newProperty.policies?.checkIn?.endTime,
        auto_block_night_before: newProperty.policies?.checkIn?.autoBlockBefore,
        auto_block_night_after: newProperty.policies?.checkOut?.autoBlockAfter,
        door_code: newProperty.policies?.checkIn?.doorCode,
        lock_code: newProperty.policies?.checkIn?.lockCode,
        check_out: newProperty.policies?.checkOut?.time,
        early_method: newProperty.policies?.arrival?.entryMethod,
        backup_entry_method: newProperty.policies?.arrival?.backupEntryMethod,
        additional_instructions: newProperty.policies?.arrival?.additionalInstructions,
        luggage_storage: newProperty.policies?.arrival?.luggageStorage,
        check_out_instructions: newProperty.policies?.arrival?.checkoutInstructions,
        suitable_for_children: newProperty.policies?.houseRules?.suitableForChildren,
        suitable_for_infants: newProperty.policies?.houseRules?.suitableForInfants,
        allow_pets: newProperty.policies?.houseRules?.allowPets,
        allow_smoking: newProperty.policies?.houseRules?.allowSmoking,
        allow_parties: newProperty.policies?.houseRules?.allowParties,
        quiet_place: newProperty.policies?.houseRules?.quietTime,
        guests_minimum_age: newProperty.policies?.houseRules?.minGuestAge,
        additional_house_rules: newProperty.policies?.houseRules?.additionalRules,
        manual_reservations: newProperty.availability?.bookingCategory === 'request',
        policy_type: newProperty.policies?.cancellation?.type,
        cancellation_fee: newProperty.policies?.cancellation?.fee,
        image: newProperty.images?.length > 0 ? newProperty.images[0] : undefined,
        images: newProperty.images?.join(',') || undefined,
        image_descriptions: newProperty.imageDescriptions?.join(',') || undefined,
        image_categories: newProperty.imageCategories?.join(',') || undefined,
        cover_image: newProperty.coverImage || undefined,
        active_status: newProperty.status === 'listed',
        nickname: newProperty.nickname,
        tags: newProperty.tags?.join(', ') || '',
        // title field removed - not in database schema
        // summary field removed - not in database schema
        // space field removed - not in database schema
        // neighborhood field removed - not in database schema
        homeowner_first_name: newProperty.homeowner?.firstName,
        homeowner_last_name: newProperty.homeowner?.lastName,
        homeowner_email: newProperty.homeowner?.email,
        homeowner_phone: newProperty.homeowner?.phone,
        homeowner_notes: newProperty.homeowner?.notes,
        legal_entity: newProperty.legalEntity,
        rental_agreement: newProperty.rentalAgreement,
        registration_number: newProperty.registrationNumber,
        registration_issue_date: newProperty.registrationIssueDate,
        registration_jurisdiction: newProperty.registrationJurisdiction,
      };
      
      // Log the property data for debugging
      console.log('Property data to be saved:', supabaseProperty);
      console.log('Property name:', supabaseProperty.property_name);
      console.log('Property type:', supabaseProperty.property_type);
      console.log('City:', supabaseProperty.city);
      console.log('Amenities:', supabaseProperty.popular_amenities);
      
      // Use working Supabase service to save or update property to database
      let result;
      if (propertyId) {
        // Update existing property
        result = await workingSupabaseService.updateProperty(propertyId, supabaseProperty);
        if (!result.success) {
          showToast('error', `Failed to update property: ${result.error}`);
          return;
        }
        console.log(`Property updated successfully with ID: ${propertyId}`);
        showToast('success', 'Property updated successfully!');
      } else {
        // Create new property
        result = await workingSupabaseService.createProperty(supabaseProperty);
        if (!result.success) {
          showToast('error', `Failed to save property to database: ${result.error}`);
          return;
        }
        const newPropertyId = result.id;
        console.log(`Property created successfully with ID: ${newPropertyId}`);
        // Save to local storage for immediate UI updates (only for new properties)
        addProperty(newProperty);
        showToast('success', 'Property created successfully!');
        
        // Store the new property ID for navigation
        if (newPropertyId) {
          // Update the propertyId state for navigation
          setPropertyData(prev => ({ ...prev, id: newPropertyId }));
        }
      }
      
      setShowPublishSuccess(true);
    } catch (error) {
      showToast('error', 'An unexpected error occurred while creating the property');
      console.error('Error creating property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePublishSuccessClose = () => {
    setShowPublishSuccess(false);
    const finalPropertyId = propertyId || propertyData.id;
    if (finalPropertyId) {
      // Navigate to property details - the page will fetch fresh data
      navigate(`/properties/${finalPropertyId}`);
    } else {
      // If no ID, go to properties list (new property should appear at top)
      navigate('/properties');
    }
  };

  const StepComponent = steps[currentStep - 1].component;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading property data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Stepper Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Stepper */}
          <div className="hidden md:block py-6">
            <div className="flex items-center justify-center relative">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center min-w-[80px] sm:min-w-[120px] relative z-10">
                    <div className="relative">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300 relative ${
                          step.id === currentStep
                            ? 'bg-primary text-primary-foreground shadow-lg scale-110'
                            : step.id < currentStep
                            ? 'bg-success text-success-foreground'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {step.id < currentStep ? (
                          <span className="animate-scale-in">✓</span>
                        ) : (
                          step.id
                        )}
                        {fireworkStep === step.id && (
                          <>
                            <div className="absolute inset-0 rounded-full border-2 border-success animate-firework" />
                            <div className="absolute inset-0 rounded-full border-2 border-success animate-firework" style={{ animationDelay: '0.1s' }} />
                            <div className="absolute inset-0 rounded-full border-2 border-success animate-firework" style={{ animationDelay: '0.2s' }} />
                          </>
                        )}
                      </div>
                    </div>
                    <span className={`text-xs mt-2 text-center px-1 ${
                      step.id === currentStep ? 'font-semibold text-foreground' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="relative flex-1 flex items-center -mx-1">
                      <div className={`w-full h-1 transition-all duration-500 ${
                        step.id < currentStep ? 'bg-success' : 'bg-muted'
                      }`} style={{ marginTop: '-20px' }} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Stepper */}
          <div className="md:hidden py-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground">
                  {currentStep}) {steps[currentStep - 1].title}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Step {currentStep} of {steps.length}
                </p>
              </div>
              <div className="flex items-center gap-1">
                {steps.map((step) => (
                  <div
                    key={step.id}
                    className={`h-2 rounded-full transition-all ${
                      step.id === currentStep
                        ? 'w-8 bg-primary'
                        : step.id < currentStep
                        ? 'w-2 bg-success'
                        : 'w-2 bg-muted'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        <div className="w-full">
          <StepComponent data={propertyData} onChange={setPropertyData} />
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-40">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="flex gap-3 flex-1 min-w-0 justify-start">
                <Button variant="ghost" size="sm" onClick={handleExit} className="gap-2 whitespace-nowrap">
                  <X className="w-4 h-4" />
                  Exit
                </Button>
                <Button variant="outline" size="sm" onClick={handleSaveDraft} className="whitespace-nowrap">
                  Save as Draft
                </Button>
              </div>
              <div className="flex gap-3 justify-end">
                {currentStep > 1 && (
                  <Button variant="outline" size="sm" onClick={handlePrevious} className="whitespace-nowrap">
                    Previous
                  </Button>
                )}
                {currentStep < steps.length ? (
                  <Button size="sm" onClick={handleNext} className="whitespace-nowrap">
                    Next
                  </Button>
                ) : (
                  <Button size="sm" onClick={handlePublish} className="whitespace-nowrap">
                    Publish Property
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent className="max-w-md">
          <AlertDialogHeader className="space-y-3">
            <AlertDialogTitle className="text-xl">Exit Property Creation?</AlertDialogTitle>
            <AlertDialogDescription className="text-base">
              Do you want to save your progress before exiting? Your changes will be saved as a draft.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2 mt-4">
            <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
            <Button variant="outline" onClick={handleExitWithoutSave} className="w-full sm:w-auto">
              Exit Without Saving
            </Button>
            <AlertDialogAction onClick={handleExitWithSave} className="w-full sm:w-auto">
              Save & Exit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Publish Success Modal */}
      <PublishSuccessModal
        isOpen={showPublishSuccess}
        onClose={handlePublishSuccessClose}
        propertyName={propertyData.name || 'Your Property'}
      />
    </div>
  );
};
