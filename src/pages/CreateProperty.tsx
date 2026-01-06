import React from 'react';
import { useParams } from 'react-router-dom';
import { CreatePropertyWizard } from '@/components/properties/CreatePropertyWizard';

const CreateProperty: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <CreatePropertyWizard propertyId={id} />;
};

export default CreateProperty;
