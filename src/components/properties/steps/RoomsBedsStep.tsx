import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Property, Room, Bed, roomTypes, bedTypes } from '@/data/propertyData';
import { Plus, Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';

interface RoomsBedsStepProps {
  data: Partial<Property>;
  onChange: (data: Partial<Property>) => void;
}

export const RoomsBedsStep: React.FC<RoomsBedsStepProps> = ({ data, onChange }) => {
  const rooms = data.rooms || [];
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

  const addRoom = () => {
    const newRoom: Room = {
      id: `room-${Date.now()}`,
      type: 'bedroom',
      name: `Room ${rooms.length + 1}`,
      isShared: false,
      beds: [],
    };
    onChange({ ...data, rooms: [...rooms, newRoom] });
  };

  const updateRoom = (roomId: string, updates: Partial<Room>) => {
    onChange({
      ...data,
      rooms: rooms.map(room => room.id === roomId ? { ...room, ...updates } : room),
    });
  };

  const deleteRoom = (roomId: string) => {
    onChange({
      ...data,
      rooms: rooms.filter(room => room.id !== roomId),
    });
  };

  const addBed = (roomId: string, bedType: string) => {
    const newBed: Bed = {
      id: `bed-${Date.now()}`,
      type: bedType as any,
    };
    onChange({
      ...data,
      rooms: rooms.map(room =>
        room.id === roomId
          ? { ...room, beds: [...(room.beds || []), newBed] }
          : room
      ),
    });
    setSelectedRoom(null);
  };

  const deleteBed = (roomId: string, bedId: string) => {
    onChange({
      ...data,
      rooms: rooms.map(room =>
        room.id === roomId
          ? { ...room, beds: (room.beds || []).filter(bed => bed.id !== bedId) }
          : room
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-foreground">Rooms & Beds</h2>
        <Button onClick={addRoom}>
          <Plus className="w-4 h-4 mr-2" />
          Add Room
        </Button>
      </div>

      <div className="space-y-4">
        {rooms.map((room) => (
          <div key={room.id} className="p-4 border border-border rounded-lg space-y-4">
            <div className="flex gap-4 items-start">
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Room Type</Label>
                  <Select
                    value={room.type}
                    onValueChange={(value: any) => updateRoom(room.id, { type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map(type => (
                        <SelectItem key={type.value} value={type.value}>
                          {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Room Name</Label>
                  <Input
                    value={room.name}
                    onChange={(e) => updateRoom(room.id, { name: e.target.value })}
                    placeholder="e.g., Master Bedroom"
                  />
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteRoom(room.id)}
                className="text-danger mt-6"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                checked={room.isShared}
                onCheckedChange={(checked) => updateRoom(room.id, { isShared: checked })}
              />
              <Label>Shared Room</Label>
            </div>

            {room.type === 'bathroom' && (
              <div>
                <Label>Bathroom Type</Label>
                <Select
                  value={room.bathroomType}
                  onValueChange={(value: any) => updateRoom(room.id, { bathroomType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Bathroom</SelectItem>
                    <SelectItem value="half">Half Bathroom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {room.type === 'bedroom' && (
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label>Beds</Label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRoom(room.id)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Bed
                  </Button>
                </div>
                <div className="space-y-2">
                  {(room.beds || []).map((bed) => (
                    <div key={bed.id} className="flex justify-between items-center p-2 bg-muted rounded">
                      <span>{bedTypes.find(t => t.value === bed.type)?.label}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteBed(room.id, bed.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bed Selection Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedRoom(null)} />
          <div className="relative bg-card rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Select Bed Type</h3>
            <div className="grid grid-cols-2 gap-2">
              {bedTypes.map((bed) => (
                <Button
                  key={bed.value}
                  variant="outline"
                  onClick={() => addBed(selectedRoom, bed.value)}
                >
                  {bed.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
