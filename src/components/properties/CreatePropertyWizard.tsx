import React, { useState } from 'react';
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

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDraft = () => {
    showToast({ message: 'Draft saved successfully', type: 'success' });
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
    showToast({ message: 'Property published successfully', type: 'success' });
    navigate('/properties');
  };

  const StepComponent = steps[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-background">
      {/* Stepper Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                        step.id === currentStep
                          ? 'bg-primary text-primary-foreground'
                          : step.id < currentStep
                          ? 'bg-success text-success-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {step.id < currentStep ? '✓' : step.id}
                    </div>
                    <span className="text-xs mt-1 hidden sm:block text-center">{step.title}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-2 ${step.id < currentStep ? 'bg-success' : 'bg-muted'}`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Step Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepComponent data={propertyData} onChange={setPropertyData} />
      </div>

      {/* Navigation Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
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
    </div>
  );
};
