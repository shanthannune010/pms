import React from 'react';
import { MapPin, Edit, Trash2, Copy, Eye } from 'lucide-react';
import { Property, getPropertyTypeLabel, getPropertyStatusColor, getCleaningStatusColor } from '@/data/propertyData';
import { Badge } from '@/components/common/Badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

interface PropertyCardProps {
  property: Property;
  viewMode: 'grid' | 'list';
  onView: (property: Property) => void;
  onEdit: (property: Property) => void;
  onDuplicate: (property: Property) => void;
  onDelete: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  viewMode,
  onView,
  onEdit,
  onDuplicate,
  onDelete,
}) => {
  const channelIcons: Record<string, string> = {
    airbnb: '🏠',
    booking: '🅱️',
    vrbo: '🏡',
  };

  if (viewMode === 'list') {
    return (
      <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer" onClick={() => onView(property)}>
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-24 h-24 object-cover rounded-md flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate">{property.name}</h3>
          <p className="text-sm text-muted-foreground truncate">{property.description?.summary}</p>
        </div>
        <Badge variant="default" className="flex-shrink-0">
          {getPropertyTypeLabel(property.propertyType)}
        </Badge>
        <div className="flex items-center gap-1 text-muted-foreground flex-shrink-0">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{property.location.city}, {property.location.state}</span>
        </div>
        <Badge className={`${getPropertyStatusColor(property.status)} text-white flex-shrink-0`}>
          {property.status === 'listed' ? 'Listed' : 'Unlisted'}
        </Badge>
        <div className="flex gap-1 flex-shrink-0">
          {property.connectedChannels.map(channel => (
            <span key={channel} className="text-lg" title={channel}>
              {channelIcons[channel]}
            </span>
          ))}
        </div>
        <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white flex-shrink-0`}>
          {property.cleaningStatus.replace('_', ' ')}
        </Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon">
              ⋮
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView(property); }}>
              <Eye className="w-4 h-4 mr-2" />
              View
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(property); }}>
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDuplicate(property); }}>
              <Copy className="w-4 h-4 mr-2" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(property); }} className="text-danger">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => onView(property)}>
      <div className="relative">
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="secondary" size="icon" className="bg-background/80 backdrop-blur-sm">
                ⋮
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView(property); }}>
                <Eye className="w-4 h-4 mr-2" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onEdit(property); }}>
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDuplicate(property); }}>
                <Copy className="w-4 h-4 mr-2" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDelete(property); }} className="text-danger">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 truncate">{property.name}</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="default">
            {getPropertyTypeLabel(property.propertyType)}
          </Badge>
          <Badge className={`${getPropertyStatusColor(property.status)} text-white`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{property.location.city}, {property.location.state}</span>
        </div>
        <div className="flex gap-2">
          {property.connectedChannels.map(channel => (
            <span key={channel} className="text-xl" title={channel}>
              {channelIcons[channel]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
