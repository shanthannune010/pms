import React from 'react';

interface PageHeaderProps {
  title: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ title }) => {
  return (
    <h2 className="text-lg font-semibold text-foreground">
      {title}
    </h2>
  );
};
