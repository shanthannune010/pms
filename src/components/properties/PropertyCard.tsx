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
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-md transition-shadow cursor-pointer" onClick={() => onView(property)}>
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full sm:w-28 sm:h-20 object-cover rounded-md flex-shrink-0"
        />
        <div className="flex-1 min-w-0 w-full">
          <h3 className="font-semibold text-foreground truncate mb-1">{property.name}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{property.description?.summary || 'No description available'}</p>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <Badge variant="default" className="text-xs">
              {getPropertyTypeLabel(property.propertyType)}
            </Badge>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <MapPin className="w-3 h-3" />
              <span>{property.location.city}, {property.location.state}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
          {property.connectedChannels.length > 0 && (
            <div className="flex gap-1">
              {property.connectedChannels.map(channel => (
                <span key={channel} className="text-base" title={channel}>
                  {channelIcons[channel]}
                </span>
              ))}
            </div>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button variant="ghost" size="icon" className="flex-shrink-0">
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
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer group" onClick={() => onView(property)}>
      <div className="relative overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.name}
          className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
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
        <h3 className="font-semibold text-foreground mb-1 truncate">{property.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 min-h-[40px]">
          {property.description?.summary || 'No description available'}
        </p>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{property.location.city}, {property.location.state}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="default" className="text-xs">
            {getPropertyTypeLabel(property.propertyType)}
          </Badge>
          <Badge className={`${getPropertyStatusColor(property.status)} text-white text-xs`}>
            {property.status === 'listed' ? 'Listed' : 'Unlisted'}
          </Badge>
          <Badge className={`${getCleaningStatusColor(property.cleaningStatus)} text-white text-xs`}>
            {property.cleaningStatus.replace('_', ' ')}
          </Badge>
        </div>
        {property.connectedChannels.length > 0 && (
          <div className="flex gap-2 pt-2 border-t border-border">
            {property.connectedChannels.map(channel => (
              <span key={channel} className="text-lg" title={channel}>
                {channelIcons[channel]}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
