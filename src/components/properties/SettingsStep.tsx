import React, { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Minus, Plus, Loader2 } from 'lucide-react';
import { workingSupabaseService, PropertySettings } from '@/lib/workingSupabaseService';
import { useToastContext } from '@/contexts/ToastContext';

interface SettingsStepProps {
  propertyId?: string;
  data?: any;
  onChange?: (data: any) => void;
}

interface AvailabilitySettings {
  minStay: number;
  maxStay: number;
  defaultAvailability: string;
  changeoverDays: string;
  bookingCategory: string;
  minPriorNotifyDays: number;
  maxBookingWindowMonths: number;
}

interface HostRevenueShare {
  taxClass: string;
  type: string;
  serviceFeeAmount: number;
  hostPercent: number;
  applyOn: string;
  applyWithTax: boolean;
  excludeTravelAgentCommission: boolean;
}

interface PricingSettings {
  minNightlyRate: number;
  baseOccupancy: number;
  extraGuestRate: number;
  paymentSchedule: string;
  securityDeposit: number;
  authorizeAutomatically: boolean;
  authorizationDays: number;
  releaseDays: number;
}

interface PropertyFees {
  cleaningFee: number;
  petFee: number;
  linenFee: number;
  communityFee: number;
}

export const SettingsStep: React.FC<SettingsStepProps> = ({ propertyId }) => {
  const { showToast } = useToastContext();
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);

  // Availability Settings
  const [availabilityOpen, setAvailabilityOpen] = useState(false);
  const [availability, setAvailability] = useState<AvailabilitySettings>({
    minStay: 0,
    maxStay: 0,
    defaultAvailability: '',
    changeoverDays: '',
    bookingCategory: '',
    minPriorNotifyDays: 0,
    maxBookingWindowMonths: 0,
  });

  // Property Taxes
  const [taxClassOpen, setTaxClassOpen] = useState(false);
  const [taxClass, setTaxClass] = useState('');

  // Host Revenue Share
  const [revenueShareOpen, setRevenueShareOpen] = useState(false);
  const [revenueShare, setRevenueShare] = useState<HostRevenueShare>({
    taxClass: '',
    type: '',
    serviceFeeAmount: 0,
    hostPercent: 0,
    applyOn: '',
    applyWithTax: false,
    excludeTravelAgentCommission: false,
  });

  // Pricing Settings
  const [pricingOpen, setPricingOpen] = useState(false);
  const [pricing, setPricing] = useState<PricingSettings>({
    minNightlyRate: 0,
    baseOccupancy: 0,
    extraGuestRate: 0,
    paymentSchedule: '',
    securityDeposit: 0,
    authorizeAutomatically: false,
    authorizationDays: 0,
    releaseDays: 0,
  });

  // Property Fees
  const [feesOpen, setFeesOpen] = useState(false);
  const [fees, setFees] = useState<PropertyFees>({
    cleaningFee: 0,
    petFee: 0,
    linenFee: 0,
    communityFee: 0,
  });

  // Travel Agent Settings
  const [travelAgentOpen, setTravelAgentOpen] = useState(false);
  const [maxCommission, setMaxCommission] = useState(0);

  const fetchSettings = useCallback(async () => {
    if (!propertyId) return;
    
    setLoading(true);
    try {
      const result = await workingSupabaseService.getPropertySettings(propertyId);
      if (result.success) {
        const settings = result.data;
        
        if (settings) {
          // Map all database fields to component state (including null/undefined values)
          setAvailability({
            minStay: settings.min_stay ?? 0,
            maxStay: settings.max_stay ?? 0,
            defaultAvailability: settings.default_availability ?? '',
            changeoverDays: settings.changeover_days ?? '',
            bookingCategory: settings.booking_category ?? '',
            minPriorNotifyDays: settings.min_prior_notify_days ?? 0,
            maxBookingWindowMonths: settings.max_booking_window_months ?? 0,
          });
          
          setTaxClass(settings.tax_class ?? '');
          
          setRevenueShare({
            taxClass: settings.revenue_share_tax_class ?? '',
            type: settings.revenue_share_type ?? '',
            serviceFeeAmount: settings.service_fee_amount ?? 0,
            hostPercent: settings.host_percent ?? 0,
            applyOn: settings.apply_on ?? '',
            applyWithTax: settings.apply_with_tax ?? false,
            excludeTravelAgentCommission: settings.exclude_travel_agent_commission ?? false,
          });
          
          setPricing({
            minNightlyRate: settings.min_nightly_rate ?? 0,
            baseOccupancy: settings.base_occupancy ?? 0,
            extraGuestRate: settings.extra_guest_rate ?? 0,
            paymentSchedule: settings.payment_schedule ?? '',
            securityDeposit: settings.security_deposit_settings ?? 0,
            authorizeAutomatically: settings.authorize_automatically ?? false,
            authorizationDays: settings.authorization_days ?? 0,
            releaseDays: settings.release_days ?? 0,
          });
          
          setFees({
            cleaningFee: settings.cleaning_fee_settings ?? 0,
            petFee: settings.pet_fee ?? 0,
            linenFee: settings.linen_fee ?? 0,
          });
          
          setMaxCommission(settings.max_commission_percent ?? 0);
        }
      }
    } catch (error) {
      console.error('Error fetching property settings:', error);
      showToast('error', 'Failed to load property settings');
    } finally {
      setLoading(false);
    }
  }, [propertyId, showToast]);

  // Fetch settings from Supabase on mount
  useEffect(() => {
    if (propertyId) {
      fetchSettings();
    }
  }, [propertyId, fetchSettings]);

  const saveSettings = useCallback(async (settingsToSave: Partial<PropertySettings>, sectionName: string) => {
    if (!propertyId) {
      showToast('error', 'Property ID is required');
      return false;
    }

    setSaving(sectionName);
    try {
      const result = await workingSupabaseService.createOrUpdatePropertySettings(propertyId, settingsToSave);
      if (result.success) {
        showToast('success', `${sectionName} saved successfully`);
        // Refresh settings from database to ensure UI is in sync
        await fetchSettings();
        return true;
      } else {
        showToast('error', result.error || 'Failed to save settings');
        return false;
      }
    } catch (error) {
      console.error('Error saving property settings:', error);
      showToast('error', 'An unexpected error occurred');
      return false;
    } finally {
      setSaving(null);
    }
  }, [propertyId, fetchSettings, showToast]);

  const NumberInput = ({ value, onChange, min = 0, max = 1000 }: { value: number; onChange: (val: number) => void; min?: number; max?: number }) => (
    <div className="flex items-center gap-2">
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className="h-4 w-4" />
      </Button>
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(Math.max(min, Math.min(max, parseInt(e.target.value) || 0)))}
        className="w-20 text-center"
        min={min}
        max={max}
      />
      <Button
        type="button"
        variant="outline"
        size="icon"
        className="h-8 w-8"
        onClick={() => onChange(Math.min(max, value + 1))}
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );

  const SettingRow = ({ label, value }: { label: string; value: string | number }) => (
    <div className="flex items-center justify-between py-4 px-4 border-b border-border last:border-0 md:border-r md:last:border-r-0 md:even:border-r-0 hover:bg-muted/30 transition-colors">
      <span className="text-sm text-muted-foreground font-medium">{label}</span>
      <span className="text-sm text-foreground font-semibold text-right ml-4">{value}</span>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6 md:p-8 max-w-7xl mx-auto">
      {/* Section 1: Availability Settings */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Availability Settings</h3>
          <Button variant="outline" size="sm" onClick={() => setAvailabilityOpen(true)}>
            Manage
          </Button>
        </div>
        <div className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <SettingRow label="Default min. stay" value={availability.minStay > 0 ? `${availability.minStay} days` : '—'} />
            <SettingRow label="Max. stay allowed" value={availability.maxStay > 0 ? `${availability.maxStay} nights` : '—'} />
            <SettingRow label="Default availability" value={availability.defaultAvailability ? availability.defaultAvailability.charAt(0).toUpperCase() + availability.defaultAvailability.slice(1) : '—'} />
            <SettingRow label="Changeover days" value={availability.changeoverDays ? (availability.changeoverDays === 'no-changeover' ? 'No changeover days' : availability.changeoverDays) : '—'} />
            <SettingRow label="Allowed booking category" value={availability.bookingCategory ? (availability.bookingCategory === 'request' ? 'Request to book' : availability.bookingCategory === 'instant' ? 'Instant booking' : availability.bookingCategory) : '—'} />
            <SettingRow label="Min. prior notify days" value={availability.minPriorNotifyDays > 0 ? `${availability.minPriorNotifyDays} night` : '—'} />
            <SettingRow label="Max. booking window" value={availability.maxBookingWindowMonths > 0 ? `${availability.maxBookingWindowMonths} months` : '—'} />
          </div>
        </div>
      </div>

      {/* Section 2: Property Taxes */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Property Taxes</h3>
          <Button variant="outline" size="sm" onClick={() => setTaxClassOpen(true)}>
            Change Tax Class
          </Button>
        </div>
        <div className="bg-card">
          {!taxClass ? (
            <div className="text-center py-12 px-6 text-muted-foreground">
              <p className="mb-4 text-sm">No results — there are no results to display.</p>
              <Button variant="outline" onClick={() => setTaxClassOpen(true)}>
                Select Tax Class
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <SettingRow label="Tax class" value={taxClass} />
            </div>
          )}
        </div>
      </div>

      {/* Section 3: Host Revenue Share */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Host Revenue Share</h3>
          <Button variant="outline" size="sm" onClick={() => setRevenueShareOpen(true)}>
            Manage
          </Button>
        </div>
        <div className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <SettingRow label="Tax class" value={revenueShare.taxClass || '—'} />
            <SettingRow label="Type" value={revenueShare.type ? (revenueShare.type === 'revenue-share' ? 'Revenue share' : revenueShare.type === 'commission' ? 'Commission' : revenueShare.type) : '—'} />
            <SettingRow label="Service fee amount" value={revenueShare.serviceFeeAmount > 0 ? `₹${revenueShare.serviceFeeAmount}` : '—'} />
            <SettingRow label="Host percent" value={revenueShare.hostPercent > 0 ? `${revenueShare.hostPercent}%` : '—'} />
            <SettingRow label="Apply on" value={revenueShare.applyOn ? revenueShare.applyOn.charAt(0).toUpperCase() + revenueShare.applyOn.slice(1) : '—'} />
            <SettingRow label="Apply with tax" value={revenueShare.applyWithTax ? 'Yes' : 'No'} />
            <SettingRow label="Exclude travel agent commission" value={revenueShare.excludeTravelAgentCommission ? 'Yes' : 'No'} />
          </div>
        </div>
      </div>

      {/* Section 4: Pricing Settings */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Pricing Settings</h3>
          <Button variant="outline" size="sm" onClick={() => setPricingOpen(true)}>
            Manage
          </Button>
        </div>
        <div className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <SettingRow label="Min. nightly rate" value={pricing.minNightlyRate > 0 ? `₹${pricing.minNightlyRate}` : '—'} />
            <SettingRow label="Base occupancy" value={pricing.baseOccupancy > 0 ? `${pricing.baseOccupancy} guest` : '—'} />
            <SettingRow label="Extra guest rate" value={pricing.extraGuestRate > 0 ? `₹${pricing.extraGuestRate}` : '—'} />
            <SettingRow label="Payment schedule" value={pricing.paymentSchedule ? (pricing.paymentSchedule === 'charge-100-3days' ? 'Charge 100% 3 days before check-in' : pricing.paymentSchedule === 'charge-50-booking' ? 'Charge 50% when booking is created' : pricing.paymentSchedule) : '—'} />
            <SettingRow label="Security deposit" value={pricing.securityDeposit > 0 ? `₹${pricing.securityDeposit}` : '—'} />
            <SettingRow label="Authorize automatically" value={pricing.authorizeAutomatically ? 'Yes' : 'No'} />
            <SettingRow label="Authorization days" value={pricing.authorizationDays > 0 ? `${pricing.authorizationDays} days` : 'On check-in'} />
            <SettingRow label="Release days" value={pricing.releaseDays > 0 ? `${pricing.releaseDays} days after check-out` : '—'} />
          </div>
        </div>
      </div>

      {/* Section 5: Property Fees */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Property Fees</h3>
          <Button variant="outline" size="sm" onClick={() => setFeesOpen(true)}>
            Manage
          </Button>
        </div>
        <div className="bg-card">
          {fees.cleaningFee === 0 && fees.petFee === 0 && fees.linenFee === 0 && fees.communityFee === 0 ? (
            <div className="text-center py-12 px-6 text-muted-foreground">
              <p className="mb-4 text-sm">No results — there are no results to display.</p>
              <Button variant="outline" onClick={() => setFeesOpen(true)}>
                Select Fees
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
              {fees.cleaningFee > 0 && <SettingRow label="Cleaning fee" value={`₹${fees.cleaningFee}`} />}
              {fees.petFee > 0 && <SettingRow label="Pet fee" value={`₹${fees.petFee}`} />}
              {fees.linenFee > 0 && <SettingRow label="Linen fee" value={`₹${fees.linenFee}`} />}
              {fees.communityFee > 0 && <SettingRow label="Community fee" value={`₹${fees.communityFee}`} />}
            </div>
          )}
        </div>
      </div>

      {/* Section 6: Travel Agent Settings */}
      <div className="border border-border rounded-lg overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b border-border">
          <h3 className="text-lg font-semibold text-foreground">Travel Agent Settings</h3>
          <Button variant="outline" size="sm" onClick={() => setTravelAgentOpen(true)}>
            Manage
          </Button>
        </div>
        <div className="bg-card">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <SettingRow label="Max. commission percent" value={maxCommission > 0 ? `${maxCommission}%` : '—'} />
          </div>
        </div>
      </div>

      {/* Availability Settings Modal */}
      <Dialog open={availabilityOpen} onOpenChange={setAvailabilityOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Availability Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Calendar Settings</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Default min. stay</Label>
                  <NumberInput value={availability.minStay} onChange={(val) => setAvailability({ ...availability, minStay: val })} max={365} />
                </div>
                <div className="space-y-2">
                  <Label>Max. stay allowed (nights)</Label>
                  <NumberInput value={availability.maxStay} onChange={(val) => setAvailability({ ...availability, maxStay: val })} max={365} />
                </div>
                <div className="space-y-2">
                  <Label>Default availability</Label>
                  <Select value={availability.defaultAvailability} onValueChange={(val) => setAvailability({ ...availability, defaultAvailability: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="available">Available</SelectItem>
                      <SelectItem value="unavailable">Unavailable</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Changeover days</Label>
                  <Select value={availability.changeoverDays} onValueChange={(val) => setAvailability({ ...availability, changeoverDays: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="no-changeover">No changeover days</SelectItem>
                      <SelectItem value="1-day">1 day</SelectItem>
                      <SelectItem value="2-days">2 days</SelectItem>
                      <SelectItem value="3-days">3 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Booking Settings</h4>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Allowed booking category</Label>
                  <Select value={availability.bookingCategory} onValueChange={(val) => setAvailability({ ...availability, bookingCategory: val })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="request">Request to book</SelectItem>
                      <SelectItem value="instant">Instant booking</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Min. prior notify days</Label>
                  <Select value={availability.minPriorNotifyDays.toString()} onValueChange={(val) => setAvailability({ ...availability, minPriorNotifyDays: parseInt(val) })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4, 5, 6, 7].map(day => (
                        <SelectItem key={day} value={day.toString()}>{day} {day === 1 ? 'day' : 'days'}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Max. booking window (months)</Label>
                  <NumberInput value={availability.maxBookingWindowMonths} onChange={(val) => setAvailability({ ...availability, maxBookingWindowMonths: val })} max={36} />
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAvailabilityOpen(false)} disabled={saving === 'availability'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  min_stay: availability.minStay,
                  max_stay: availability.maxStay,
                  default_availability: availability.defaultAvailability,
                  changeover_days: availability.changeoverDays,
                  booking_category: availability.bookingCategory,
                  min_prior_notify_days: availability.minPriorNotifyDays,
                  max_booking_window_months: availability.maxBookingWindowMonths,
                }, 'Availability Settings');
                if (success) {
                  setAvailabilityOpen(false);
                }
              }}
              disabled={saving === 'availability'}
            >
              {saving === 'availability' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Tax Class Modal */}
      <Dialog open={taxClassOpen} onOpenChange={setTaxClassOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Tax Class</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Tax Class</Label>
              <Select value={taxClass} onValueChange={setTaxClass}>
                <SelectTrigger>
                  <SelectValue placeholder="Select tax class..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="reduced">Reduced</SelectItem>
                  <SelectItem value="zero">Zero Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTaxClassOpen(false)} disabled={saving === 'taxClass'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  tax_class: taxClass,
                }, 'Property Taxes');
                if (success) {
                  setTaxClassOpen(false);
                }
              }}
              disabled={saving === 'taxClass'}
            >
              {saving === 'taxClass' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Host Revenue Share Modal */}
      <Dialog open={revenueShareOpen} onOpenChange={setRevenueShareOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Host Revenue Share</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Tax class</Label>
              <Select value={revenueShare.taxClass} onValueChange={(val) => setRevenueShare({ ...revenueShare, taxClass: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="reduced">Reduced</SelectItem>
                  <SelectItem value="zero">Zero Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={revenueShare.type} onValueChange={(val) => setRevenueShare({ ...revenueShare, type: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="revenue-share">Revenue share</SelectItem>
                  <SelectItem value="commission">Commission</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Service fee amount</Label>
              <NumberInput value={revenueShare.serviceFeeAmount} onChange={(val) => setRevenueShare({ ...revenueShare, serviceFeeAmount: val })} max={10000} />
            </div>
            <div className="space-y-2">
              <Label>Host percent (%)</Label>
              <NumberInput value={revenueShare.hostPercent} onChange={(val) => setRevenueShare({ ...revenueShare, hostPercent: val })} max={100} />
            </div>
            <div className="space-y-2">
              <Label>Apply on</Label>
              <Select value={revenueShare.applyOn} onValueChange={(val) => setRevenueShare({ ...revenueShare, applyOn: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="accommodation">Accommodation</SelectItem>
                  <SelectItem value="subtotal">Subtotal</SelectItem>
                  <SelectItem value="total">Total</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="apply-with-tax" 
                checked={revenueShare.applyWithTax}
                onCheckedChange={(checked) => setRevenueShare({ ...revenueShare, applyWithTax: checked as boolean })}
              />
              <Label htmlFor="apply-with-tax" className="cursor-pointer">Apply with tax</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="exclude-travel-agent" 
                checked={revenueShare.excludeTravelAgentCommission}
                onCheckedChange={(checked) => setRevenueShare({ ...revenueShare, excludeTravelAgentCommission: checked as boolean })}
              />
              <Label htmlFor="exclude-travel-agent" className="cursor-pointer">Exclude travel agent commission</Label>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRevenueShareOpen(false)} disabled={saving === 'revenueShare'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  revenue_share_tax_class: revenueShare.taxClass,
                  revenue_share_type: revenueShare.type,
                  service_fee_amount: revenueShare.serviceFeeAmount,
                  host_percent: revenueShare.hostPercent,
                  apply_on: revenueShare.applyOn,
                  apply_with_tax: revenueShare.applyWithTax,
                  exclude_travel_agent_commission: revenueShare.excludeTravelAgentCommission,
                }, 'Host Revenue Share');
                if (success) {
                  setRevenueShareOpen(false);
                }
              }}
              disabled={saving === 'revenueShare'}
            >
              {saving === 'revenueShare' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Pricing Settings Modal */}
      <Dialog open={pricingOpen} onOpenChange={setPricingOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Pricing Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Min. nightly rate (₹)</Label>
                <Input
                  type="number"
                  value={pricing.minNightlyRate}
                  onChange={(e) => setPricing({ ...pricing, minNightlyRate: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Base occupancy</Label>
                <NumberInput value={pricing.baseOccupancy} onChange={(val) => setPricing({ ...pricing, baseOccupancy: val })} min={1} max={20} />
              </div>
              <div className="space-y-2">
                <Label>Extra guest rate (₹)</Label>
                <Input
                  type="number"
                  value={pricing.extraGuestRate}
                  onChange={(e) => setPricing({ ...pricing, extraGuestRate: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Payment schedule</Label>
                <Select value={pricing.paymentSchedule} onValueChange={(val) => setPricing({ ...pricing, paymentSchedule: val })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="charge-100-3days">Charge 100% 3 days before check-in</SelectItem>
                    <SelectItem value="charge-50-booking">Charge 50% when booking is created</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <h4 className="font-semibold text-foreground">Security Deposit</h4>
              <div className="space-y-2">
                <Label>Security deposit (₹)</Label>
                <Input
                  type="number"
                  value={pricing.securityDeposit}
                  onChange={(e) => setPricing({ ...pricing, securityDeposit: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="authorize-auto" 
                  checked={pricing.authorizeAutomatically}
                  onCheckedChange={(checked) => setPricing({ ...pricing, authorizeAutomatically: checked as boolean })}
                />
                <Label htmlFor="authorize-auto" className="cursor-pointer">Authorize automatically</Label>
              </div>
              <div className="space-y-2">
                <Label>Authorization days</Label>
                <NumberInput value={pricing.authorizationDays} onChange={(val) => setPricing({ ...pricing, authorizationDays: val })} max={30} />
              </div>
              <div className="space-y-2">
                <Label>Release days (after check-out)</Label>
                <NumberInput value={pricing.releaseDays} onChange={(val) => setPricing({ ...pricing, releaseDays: val })} max={30} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPricingOpen(false)} disabled={saving === 'pricing'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  min_nightly_rate: pricing.minNightlyRate,
                  base_occupancy: pricing.baseOccupancy,
                  extra_guest_rate: pricing.extraGuestRate,
                  payment_schedule: pricing.paymentSchedule,
                  security_deposit_settings: pricing.securityDeposit,
                  authorize_automatically: pricing.authorizeAutomatically,
                  authorization_days: pricing.authorizationDays,
                  release_days: pricing.releaseDays,
                }, 'Pricing Settings');
                if (success) {
                  setPricingOpen(false);
                }
              }}
              disabled={saving === 'pricing'}
            >
              {saving === 'pricing' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Property Fees Modal */}
      <Dialog open={feesOpen} onOpenChange={setFeesOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Property Fees</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Cleaning fee (₹)</Label>
                <Input
                  type="number"
                  value={fees.cleaningFee}
                  onChange={(e) => setFees({ ...fees, cleaningFee: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Pet fee (₹)</Label>
                <Input
                  type="number"
                  value={fees.petFee}
                  onChange={(e) => setFees({ ...fees, petFee: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Linen fee (₹)</Label>
                <Input
                  type="number"
                  value={fees.linenFee}
                  onChange={(e) => setFees({ ...fees, linenFee: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <Label>Community fee (₹)</Label>
                <Input
                  type="number"
                  value={fees.communityFee}
                  onChange={(e) => setFees({ ...fees, communityFee: parseInt(e.target.value) || 0 })}
                  placeholder="0"
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setFeesOpen(false)} disabled={saving === 'fees'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  cleaning_fee_settings: fees.cleaningFee,
                  pet_fee: fees.petFee,
                  linen_fee: fees.linenFee,
                  community_fee: fees.communityFee,
                }, 'Property Fees');
                if (success) {
                  setFeesOpen(false);
                }
              }}
              disabled={saving === 'fees'}
            >
              {saving === 'fees' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Travel Agent Settings Modal */}
      <Dialog open={travelAgentOpen} onOpenChange={setTravelAgentOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Pricing Settings</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Max. commission percent (%)</Label>
              <Input
                type="number"
                value={maxCommission}
                onChange={(e) => setMaxCommission(parseInt(e.target.value) || 0)}
                placeholder="0"
                min={0}
                max={100}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTravelAgentOpen(false)} disabled={saving === 'travelAgent'}>Cancel</Button>
            <Button 
              onClick={async () => {
                const success = await saveSettings({
                  max_commission_percent: maxCommission,
                }, 'Travel Agent Settings');
                if (success) {
                  setTravelAgentOpen(false);
                }
              }}
              disabled={saving === 'travelAgent'}
            >
              {saving === 'travelAgent' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save'
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};


