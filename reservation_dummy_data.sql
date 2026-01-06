-- Dummy data for reservation table
-- Note: Replace property_id values with actual property IDs from your properties table

-- First, get a property ID (assuming you have at least one property)
-- You may need to adjust these UUIDs based on your actual property IDs

-- Insert sample reservations
INSERT INTO reservation (
  reservation_id, property_id, guest_name, guest_first_name, guest_last_name,
  guest_email, guest_phone, status, channel, stay_status,
  check_in, check_in_time, check_out, check_out_time, nights,
  inbox_date, guests_adults, guests_children, guests_infants, guests_pets,
  payment_status, paid_amount, total_amount, balance_due, payout, currency,
  cancellation_policy, is_connected, invoice_sent, created_date
) VALUES
-- Reservation 1
(
  'RES001ABC',
  (SELECT id FROM properties LIMIT 1 OFFSET 0),
  'John Doe',
  'John',
  'Doe',
  'john.doe@example.com',
  '+1-555-0101',
  'confirmed',
  'airbnb',
  'upcoming',
  CURRENT_DATE + INTERVAL '5 days',
  '15:00:00',
  CURRENT_DATE + INTERVAL '8 days',
  '11:00:00',
  3,
  CURRENT_DATE - INTERVAL '10 days',
  2,
  0,
  0,
  0,
  'fully_paid',
  1500.00,
  1500.00,
  0.00,
  1275.00,
  'USD',
  'flexible',
  true,
  true,
  CURRENT_DATE - INTERVAL '10 days'
),
-- Reservation 2
(
  'RES002XYZ',
  (SELECT id FROM properties LIMIT 1 OFFSET 0),
  'Jane Smith',
  'Jane',
  'Smith',
  'jane.smith@example.com',
  '+1-555-0102',
  'pending',
  'booking',
  'upcoming',
  CURRENT_DATE + INTERVAL '12 days',
  '15:00:00',
  CURRENT_DATE + INTERVAL '15 days',
  '11:00:00',
  3,
  CURRENT_DATE - INTERVAL '5 days',
  1,
  1,
  0,
  0,
  'partially_paid',
  500.00,
  1200.00,
  700.00,
  1020.00,
  'USD',
  'moderate',
  true,
  false,
  CURRENT_DATE - INTERVAL '5 days'
),
-- Reservation 3
(
  'RES003DEF',
  (SELECT id FROM properties LIMIT 1 OFFSET 0),
  'Mike Johnson',
  'Mike',
  'Johnson',
  'mike.johnson@example.com',
  '+1-555-0103',
  'confirmed',
  'direct',
  'checked_in',
  CURRENT_DATE - INTERVAL '2 days',
  '15:00:00',
  CURRENT_DATE + INTERVAL '3 days',
  '11:00:00',
  5,
  CURRENT_DATE - INTERVAL '15 days',
  4,
  0,
  1,
  1,
  'fully_paid',
  2500.00,
  2500.00,
  0.00,
  2125.00,
  'USD',
  'firm',
  true,
  true,
  CURRENT_DATE - INTERVAL '15 days'
),
-- Reservation 4
(
  'RES004GHI',
  (SELECT id FROM properties LIMIT 1 OFFSET 0),
  'Sarah Williams',
  'Sarah',
  'Williams',
  'sarah.williams@example.com',
  '+1-555-0104',
  'cancelled',
  'vrbo',
  'upcoming',
  CURRENT_DATE + INTERVAL '20 days',
  '15:00:00',
  CURRENT_DATE + INTERVAL '23 days',
  '11:00:00',
  3,
  CURRENT_DATE - INTERVAL '8 days',
  2,
  0,
  0,
  0,
  'refunded',
  0.00,
  1800.00,
  0.00,
  0.00,
  'USD',
  'flexible',
  false,
  false,
  CURRENT_DATE - INTERVAL '8 days'
),
-- Reservation 5
(
  'RES005JKL',
  (SELECT id FROM properties LIMIT 1 OFFSET 0),
  'David Brown',
  'David',
  'Brown',
  'david.brown@example.com',
  '+1-555-0105',
  'confirmed',
  'expedia',
  'upcoming',
  CURRENT_DATE + INTERVAL '30 days',
  '15:00:00',
  CURRENT_DATE + INTERVAL '35 days',
  '11:00:00',
  5,
  CURRENT_DATE - INTERVAL '12 days',
  3,
  2,
  0,
  0,
  'partially_paid',
  1000.00,
  3000.00,
  2000.00,
  2550.00,
  'USD',
  'strict',
  true,
  true,
  CURRENT_DATE - INTERVAL '12 days'
);

-- Insert folio items for reservations
INSERT INTO folio_item (reservation_id, category, description, amount, date, type)
SELECT 
  r.id,
  'Accommodation fare',
  'Nightly rate',
  r.total_amount * 0.8,
  r.check_in,
  'charge'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES002XYZ', 'RES003DEF', 'RES004GHI', 'RES005JKL');

INSERT INTO folio_item (reservation_id, category, description, amount, date, type)
SELECT 
  r.id,
  'Cleaning fee',
  'One-time cleaning',
  r.total_amount * 0.1,
  r.check_in,
  'charge'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES002XYZ', 'RES003DEF', 'RES004GHI', 'RES005JKL');

INSERT INTO folio_item (reservation_id, category, description, amount, date, type)
SELECT 
  r.id,
  'Host channel fee',
  'Platform commission',
  -(r.total_amount * 0.03),
  r.check_in,
  'credit'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES002XYZ', 'RES003DEF', 'RES004GHI', 'RES005JKL');

-- Insert payments for reservations
INSERT INTO payment (reservation_id, date, status, method, platform, amount, processor_account, creation_date)
SELECT 
  r.id,
  r.check_in - INTERVAL '5 days',
  'approved',
  'Credit Card',
  r.channel,
  r.paid_amount,
  'Main Account',
  r.check_in - INTERVAL '6 days'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES003DEF', 'RES005JKL') AND r.paid_amount > 0;

-- Insert activity logs for reservations
INSERT INTO activity_log (reservation_id, event_type, description, timestamp, source)
SELECT 
  r.id,
  'imported',
  'Reservation imported to system',
  r.created_date - INTERVAL '1 day',
  'System'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES002XYZ', 'RES003DEF', 'RES004GHI', 'RES005JKL');

INSERT INTO activity_log (reservation_id, event_type, description, timestamp, source)
SELECT 
  r.id,
  'confirmed',
  'Reservation confirmed',
  r.created_date,
  CASE 
    WHEN r.channel = 'airbnb' THEN 'AirbnbChannelService'
    WHEN r.channel = 'booking' THEN 'BookingChannelService'
    WHEN r.channel = 'direct' THEN 'DirectBooking'
    ELSE 'ChannelService'
  END
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES002XYZ', 'RES003DEF', 'RES005JKL') AND r.status = 'confirmed';

INSERT INTO activity_log (reservation_id, event_type, description, timestamp, source)
SELECT 
  r.id,
  'payment_received',
  'Payment received',
  r.check_in - INTERVAL '5 days',
  'PaymentProcessor'
FROM reservation r
WHERE r.reservation_id IN ('RES001ABC', 'RES003DEF', 'RES005JKL') AND r.paid_amount > 0;

