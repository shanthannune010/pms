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
import { X } from 'lucide-react';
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

export const CreatePropertyWizard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [showPublishSuccess, setShowPublishSuccess] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [fireworkStep, setFireworkStep] = useState<number | null>(null);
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

  useEffect(() => {
    // Trigger firework animation when a step is completed
    if (completedSteps.includes(currentStep - 1) && currentStep > 1) {
      setFireworkStep(currentStep - 1);
      setTimeout(() => setFireworkStep(null), 800);
    }
  }, [completedSteps, currentStep]);

  const handleNext = () => {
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

  const handlePublish = () => {
    const newProperty: Property = {
      ...propertyData as Property,
      id: `prop-${Date.now()}`,
      status: 'listed',
      cleaningStatus: 'clean',
      score: 75,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
    };
    
    addProperty(newProperty);
    setShowPublishSuccess(true);
  };

  const handlePublishSuccessClose = () => {
    setShowPublishSuccess(false);
    navigate('/properties');
  };

  const StepComponent = steps[currentStep - 1].component;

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
