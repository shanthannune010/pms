-- Create reservation table with foreign key to properties table
-- This table stores all reservation information

CREATE TABLE IF NOT EXISTS reservation (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id TEXT NOT NULL UNIQUE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  
  -- Guest Information
  guest_name TEXT NOT NULL,
  guest_first_name TEXT,
  guest_last_name TEXT,
  guest_email TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  guest_additional_email TEXT,
  guest_additional_phone TEXT,
  guest_city TEXT,
  guest_country TEXT,
  guest_street TEXT,
  guest_state TEXT,
  guest_zip_code TEXT,
  guest_notes TEXT,
  guest_auto_review BOOLEAN DEFAULT false,
  guest_allergies TEXT[],
  guest_interests TEXT[],
  guest_dietary_preferences TEXT[],
  guest_preferred_language TEXT,
  guest_birthday DATE,
  guest_gender TEXT CHECK (guest_gender IN ('male', 'female', 'other')),
  guest_pronouns TEXT,
  guest_marital_status TEXT,
  guest_kids INTEGER DEFAULT 0,
  guest_passport_number TEXT,
  guest_identity_card_number TEXT,
  guest_nationality TEXT,
  guest_marketing_consent BOOLEAN DEFAULT false,
  
  -- Travel Information
  travel_transport_method TEXT,
  travel_flight_number TEXT,
  travel_reason_of_visit TEXT,
  travel_booked_on_behalf TEXT,
  
  -- Reservation Details
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('confirmed', 'pending', 'cancelled', 'inquiry', 'reserved')),
  channel TEXT NOT NULL DEFAULT 'direct' CHECK (channel IN ('airbnb', 'booking', 'vrbo', 'direct', 'expedia', 'manual')),
  stay_status TEXT DEFAULT 'upcoming' CHECK (stay_status IN ('upcoming', 'checked_in', 'checked_out', 'no_show')),
  
  -- Dates
  check_in DATE NOT NULL,
  check_in_time TIME NOT NULL DEFAULT '15:00:00',
  check_out DATE NOT NULL,
  check_out_time TIME NOT NULL DEFAULT '11:00:00',
  nights INTEGER NOT NULL,
  inbox_date DATE,
  created_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  -- Guests Count
  guests_adults INTEGER NOT NULL DEFAULT 1,
  guests_children INTEGER DEFAULT 0,
  guests_infants INTEGER DEFAULT 0,
  guests_pets INTEGER DEFAULT 0,
  
  -- Financial Information
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('fully_paid', 'partially_paid', 'pending', 'refunded')),
  paid_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  balance_due DECIMAL(10, 2) NOT NULL DEFAULT 0,
  payout DECIMAL(10, 2) NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'USD',
  
  -- Financial Summary (stored as JSONB for flexibility)
  financial_summary JSONB,
  
  -- Policies and Additional Info
  cancellation_policy TEXT DEFAULT 'flexible' CHECK (cancellation_policy IN ('flexible', 'moderate', 'firm', 'strict', 'super_strict', 'non_refundable')),
  meal_plan TEXT,
  opportunity_name TEXT,
  special_requests TEXT,
  notes TEXT,
  extra_information TEXT,
  
  -- Flags
  is_connected BOOLEAN DEFAULT false,
  invoice_sent BOOLEAN DEFAULT false,
  invoice_sent_by TEXT,
  
  -- ETA/ETD
  eta TIMESTAMP WITH TIME ZONE,
  etd TIMESTAMP WITH TIME ZONE,
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_reservation_property_id ON reservation(property_id);
CREATE INDEX IF NOT EXISTS idx_reservation_reservation_id ON reservation(reservation_id);
CREATE INDEX IF NOT EXISTS idx_reservation_status ON reservation(status);
CREATE INDEX IF NOT EXISTS idx_reservation_payment_status ON reservation(payment_status);
CREATE INDEX IF NOT EXISTS idx_reservation_channel ON reservation(channel);
CREATE INDEX IF NOT EXISTS idx_reservation_check_in ON reservation(check_in);
CREATE INDEX IF NOT EXISTS idx_reservation_check_out ON reservation(check_out);
CREATE INDEX IF NOT EXISTS idx_reservation_guest_email ON reservation(guest_email);
CREATE INDEX IF NOT EXISTS idx_reservation_created_date ON reservation(created_date);

-- Create folio_items table for line items
CREATE TABLE IF NOT EXISTS folio_item (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID NOT NULL REFERENCES reservation(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  description TEXT,
  amount DECIMAL(10, 2) NOT NULL,
  date DATE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('charge', 'credit')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_folio_item_reservation_id ON folio_item(reservation_id);

-- Create payment table
CREATE TABLE IF NOT EXISTS payment (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID NOT NULL REFERENCES reservation(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('approved', 'pending', 'failed')),
  method TEXT NOT NULL,
  platform TEXT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  processor_account TEXT,
  creation_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_payment_reservation_id ON payment(reservation_id);

-- Create activity_log table
CREATE TABLE IF NOT EXISTS activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID NOT NULL REFERENCES reservation(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('imported', 'created', 'confirmed', 'modified', 'cancelled', 'payment_received')),
  description TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  source TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activity_log_reservation_id ON activity_log(reservation_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_timestamp ON activity_log(timestamp);

-- Create task table
CREATE TABLE IF NOT EXISTS task (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID NOT NULL REFERENCES reservation(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'cancelled')),
  assigned_to TEXT,
  due_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_task_reservation_id ON task(reservation_id);

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_reservation_updated_at BEFORE UPDATE ON reservation
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

