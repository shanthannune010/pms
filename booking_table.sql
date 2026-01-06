-- Create booking table with foreign key to properties table
-- This table stores all booking information

CREATE TABLE IF NOT EXISTS booking (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  title TEXT,
  guest_name TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER NOT NULL DEFAULT 1,
  amount DECIMAL(10, 2) NOT NULL DEFAULT 0,
  payment_status TEXT NOT NULL DEFAULT 'unpaid',
  channel TEXT NOT NULL DEFAULT 'Direct',
  thumbnail TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on property_id for faster joins
CREATE INDEX IF NOT EXISTS idx_booking_property_id ON booking(property_id);

-- Create index on status for faster filtering
CREATE INDEX IF NOT EXISTS idx_booking_status ON booking(status);

-- Create index on check_in for date filtering
CREATE INDEX IF NOT EXISTS idx_booking_check_in ON booking(check_in);

-- Create index on payment_status for filtering
CREATE INDEX IF NOT EXISTS idx_booking_payment_status ON booking(payment_status);

-- Create index on channel for filtering
CREATE INDEX IF NOT EXISTS idx_booking_channel ON booking(channel);

-- Add trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_booking_updated_at BEFORE UPDATE ON booking
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data (optional - remove if not needed)
-- INSERT INTO booking (property_id, title, guest_name, status, check_in, check_out, guests, amount, payment_status, channel, thumbnail)
-- VALUES 
--   ((SELECT id FROM properties LIMIT 1), 'xyz abc', 'John Doe', 'pending_host_confirmation', '2025-10-01', '2025-10-03', 2, 11554.00, 'unpaid', 'Airbnb', '/placeholder.svg'),
--   ((SELECT id FROM properties LIMIT 1 OFFSET 1), 'Jane Smith', 'Jane Smith', 'confirmed', '2025-10-05', '2025-10-08', 1, 8500.00, 'paid', 'Booking.com', '/placeholder.svg'),
--   ((SELECT id FROM properties LIMIT 1 OFFSET 2), 'Mike Johnson', 'Mike Johnson', 'completed', '2025-09-20', '2025-09-25', 4, 45000.00, 'paid', 'Direct', '/placeholder.svg');

