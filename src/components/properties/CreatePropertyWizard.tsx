import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { PropertyDetailsStep } from './steps/PropertyDetailsStep';
import { LocationStep } from './steps/LocationStep';
import { RoomsBedsStep } from './steps/RoomsBedsStep';
import { AmenitiesStep } from './steps/AmenitiesStep';
import { PricingStep } from './steps/PricingStep';
import { PoliciesStep } from './steps/PoliciesStep';
import { ImagesStep } from './steps/ImagesStep';
import { SettingsStep } from './steps/SettingsStep';
import { Property } from '@/data/propertyData';
import { useNavigate } from 'react-router-dom';
import { useToastContext } from '@/contexts/ToastContext';
import { addProperty } from '@/data/propertyData';
import { X } from 'lucide-react';
import confetti from 'canvas-confetti';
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

const steps = [
  { id: 1, title: 'Property Details', component: PropertyDetailsStep },
  { id: 2, title: 'Location', component: LocationStep },
  { id: 3, title: 'Rooms & Beds', component: RoomsBedsStep },
  { id: 4, title: 'Amenities', component: AmenitiesStep },
  { id: 5, title: 'Pricing & Availability', component: PricingStep },
  { id: 6, title: 'Policies', component: PoliciesStep },
  { id: 7, title: 'Images', component: ImagesStep },
  { id: 8, title: 'Settings', component: SettingsStep },
];

export const CreatePropertyWizard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToastContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [showExitDialog, setShowExitDialog] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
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
    // Trigger confetti when a step is completed
    if (completedSteps.includes(currentStep - 1) && currentStep > 1) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.2 }
      });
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
    showToast('success', 'Property published successfully');
    navigate('/properties');
  };

  const StepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-background">
      {/* Exit Button */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Button variant="ghost" size="sm" onClick={handleExit} className="gap-2">
            <X className="w-4 h-4" />
            Exit
          </Button>
        </div>
      </div>

      {/* Stepper Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <div className="flex items-center justify-center relative">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center min-w-[80px] sm:min-w-[120px] relative z-10">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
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
                    </div>
                    <span className={`text-xs mt-2 text-center px-1 ${
                      step.id === currentStep ? 'font-semibold text-foreground' : 'text-muted-foreground'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="relative flex-1 h-12 flex items-center -mx-2">
                      <div className={`w-full h-1 transition-all duration-500 ${
                        step.id < currentStep ? 'bg-success' : 'bg-muted'
                      }`} />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
        <StepComponent data={propertyData} onChange={setPropertyData} />
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border shadow-lg z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={handleSaveDraft}>
              Save as Draft
            </Button>
            <div className="flex gap-3">
              {currentStep > 1 && (
                <Button variant="outline" onClick={handlePrevious}>
                  Previous
                </Button>
              )}
              {currentStep < steps.length ? (
                <Button onClick={handleNext}>
                  Next
                </Button>
              ) : (
                <Button onClick={handlePublish}>
                  Publish Property
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Exit Confirmation Dialog */}
      <AlertDialog open={showExitDialog} onOpenChange={setShowExitDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Exit Property Creation?</AlertDialogTitle>
            <AlertDialogDescription>
              Do you want to save your progress before exiting?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <Button variant="outline" onClick={handleExitWithoutSave}>
              Exit Without Saving
            </Button>
            <AlertDialogAction onClick={handleExitWithSave}>
              Save & Exit
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
