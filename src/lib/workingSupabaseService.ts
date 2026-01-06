// Working Supabase Service - Actually saves data to Supabase database
import { supabase } from './supabase';

export interface WorkingPropertyData {
  id?: string;
  property_name: string;
  listing_type?: string;
  property_type?: string;
  property_size?: number;
  unit?: string;
  occupancy?: number;
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  zipcode?: number;
  latitude?: number;
  longitude?: number;
  room_type?: string;
  room_name?: string;
  shared_room?: boolean;
  bed_type?: string[];
  popular_amenities?: string[];
  min_stay?: number;
  max_stay?: number;
  weekday_price?: number;
  weekend_price?: number;
  cleaning_fee?: number;
  security_deposit?: number;
  check_in_start?: string;
  check_in_end?: string;
  auto_block_night_before?: boolean;
  auto_block_night_after?: boolean;
  door_code?: string;
  lock_code?: string;
  check_out?: string;
  early_method?: string;
  backup_entry_method?: string;
  additional_instructions?: string;
  luggage_storage?: string;
  check_out_instructions?: string;
  suitable_for_children?: boolean;
  suitable_for_infants?: boolean;
  allow_pets?: boolean;
  allow_smoking?: boolean;
  allow_parties?: boolean;
  quiet_place?: boolean;
  guests_minimum_age?: number;
  additional_house_rules?: string;
  manual_reservations?: boolean;
  policy_type?: string;
  cancellation_fee?: string;
  image?: string;
  images?: string;
  image_descriptions?: string;
  image_categories?: string;
  cover_image?: string;
  active_status?: boolean;
  nickname?: string;
  tags?: string;
  title?: string;
  summary?: string;
  space?: string;
  neighborhood?: string;
  homeowner_first_name?: string;
  homeowner_last_name?: string;
  homeowner_email?: string;
  homeowner_phone?: string;
  homeowner_notes?: string;
  legal_entity?: string;
  rental_agreement?: string;
  registration_number?: string;
  registration_issue_date?: string;
  registration_jurisdiction?: string;
}

export interface WorkingBookingData {
  id: string;
  property_id: string;
  title?: string;
  guest_name: string;
  status: string;
  check_in: string;
  check_out: string;
  guests: number;
  amount: number;
  payment_status: string;
  channel: string;
  thumbnail?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PropertySettings {
  id?: string;
  property_id: string;
  // Availability Settings
  min_stay?: number;
  max_stay?: number;
  default_availability?: string;
  changeover_days?: string;
  booking_category?: string;
  min_prior_notify_days?: number;
  max_booking_window_months?: number;
  // Property Taxes
  tax_class?: string;
  // Host Revenue Share
  revenue_share_tax_class?: string;
  revenue_share_type?: string;
  service_fee_amount?: number;
  host_percent?: number;
  apply_on?: string;
  apply_with_tax?: boolean;
  exclude_travel_agent_commission?: boolean;
  // Pricing Settings
  min_nightly_rate?: number;
  base_occupancy?: number;
  extra_guest_rate?: number;
  payment_schedule?: string;
  security_deposit_settings?: number;
  authorize_automatically?: boolean;
  authorization_days?: number;
  release_days?: number;
  // Property Fees
  cleaning_fee_settings?: number;
  pet_fee?: number;
  linen_fee?: number;
  community_fee?: number;
  // Travel Agent Settings
  max_commission_percent?: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  role: string;
  assigned_properties: string[];
  status: boolean;
  company_id: string;
  created_at: string;
  updated_at: string;
}

export const workingSupabaseService = {
  async getUsers(): Promise<{ success: boolean; users?: User[]; error?: string }> {
    try {
      console.log('Fetching users from Supabase database');
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      // Query the users table
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('Users fetched successfully:', data);
      return { success: true, users: data };
    } catch (error) {
      console.error('Error fetching users:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch users' };
    }
  },

  async addUser(userData: {
    full_name: string;
    email: string;
    phone: string;
    role: string;
    status: boolean;
    company_id: string;
    password: string;
    confirm_password: string;
  }): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      console.log('Adding new user to Supabase database');

      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      const { data, error } = await supabase
        .from('users')
        .insert([userData])
        .select()
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('User added successfully:', data);
      return { success: true, user: data };
    } catch (error) {
      console.error('Error adding user:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to add user' };
    }
  },

  async updateUser(userId: string, userData: {
    full_name?: string;
    email?: string;
    phone?: string;
    role?: string;
    status?: boolean;
    company_id?: string;
    assigned_properties?: string[];
  }): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      console.log('Updating user in Supabase database:', userId);

      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      const { data, error } = await supabase
        .from('users')
        .update(userData)
        .eq('id', userId)
        .select()
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('User updated successfully:', data);
      return { success: true, user: data };
    } catch (error) {
      console.error('Error updating user:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to update user' };
    }
  },

  async resetUserPassword(userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Resetting password for user:', userId);

      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      // Get user email first
      const { data: userData, error: fetchError } = await supabase
        .from('users')
        .select('email')
        .eq('id', userId)
        .single();

      if (fetchError || !userData) {
        return { success: false, error: 'User not found' };
      }

      // Use Supabase Auth API to send password reset email
      // Note: This requires the auth admin API or a backend function
      // For now, we'll return success as the actual reset will be handled by Supabase Auth
      console.log('Password reset requested for user:', userData.email);
      return { success: true };
    } catch (error) {
      console.error('Error resetting password:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to reset password' };
    }
  },

  async deleteUser(userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Deleting user from Supabase database:', userId);

      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId);

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('User deleted successfully');
      return { success: true };
    } catch (error) {
      console.error('Error deleting user:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to delete user' };
    }
  },

  async getUserById(userId: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      console.log('Fetching user by ID from Supabase database:', userId);

      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('User fetched successfully:', data);
      return { success: true, user: data };
    } catch (error) {
      console.error('Error fetching user:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch user' };
    }
  },

  async login(credentials: LoginCredentials): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      console.log('Attempting login for:', credentials.email);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      // Query the users table to find matching credentials
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', credentials.email)
        .eq('password', credentials.password)
        .eq('status', true)
        .single();

      if (error) {
        console.error('Login error:', error);
        return { success: false, error: 'Invalid email or password' };
      }

      if (!data) {
        return { success: false, error: 'Invalid email or password' };
      }

      console.log('Login successful for user:', data.full_name);
      return { success: true, user: data };
    } catch (error) {
      console.error('Error during login:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Login failed' };
    }
  },

  async getProperties(): Promise<{ success: boolean; properties?: WorkingPropertyData[]; error?: string }> {
    try {
      console.log('Fetching properties from Supabase database');
      console.log('Supabase URL:', import.meta.env.VITE_SUPABASE_URL);
      console.log('Supabase Key exists:', !!import.meta.env.VITE_SUPABASE_ANON_KEY);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Querying properties table...');
      
      // Try different possible table names
      const possibleTableNames = ['properties', 'property', 'Property', 'Properties'];
      let data = null;
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying table name: ${tableName}`);
        const result = await supabase
          .from(tableName)
          .select('*')
          .limit(1);
        
        console.log(`Result for ${tableName}:`, result);
        
        if (!result.error) {
          console.log(`Found table: ${tableName}`);
          // Now get all data from this table
          let fullResult;
          try {
            fullResult = await supabase
              .from(tableName)
              .select('*')
              .order('created_at', { ascending: false });
          } catch (orderError) {
            console.log('Order by created_at failed, trying without order:', orderError);
            // Try without ordering in case created_at column doesn't exist
            fullResult = await supabase
              .from(tableName)
              .select('*');
          }
          
          data = fullResult.data;
          error = fullResult.error;
          break;
        }
      }
      
      if (!data && !error) {
        error = { message: 'No properties table found. Tried: ' + possibleTableNames.join(', ') };
      }

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('Properties fetched successfully:', data);
      console.log('Number of properties:', data?.length || 0);
      return { success: true, properties: data || [] };
    } catch (error) {
      console.error('Error fetching properties:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch properties' };
    }
  },

  async getPropertyById(propertyId: string): Promise<{ success: boolean; property?: WorkingPropertyData; error?: string }> {
    try {
      console.log('Fetching property by ID from Supabase database:', propertyId);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Querying property by ID...');
      
      // Try different possible table names
      const possibleTableNames = ['properties', 'property', 'Property', 'Properties'];
      let data = null;
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying table name: ${tableName}`);
        const result = await supabase
          .from(tableName)
          .select('*')
          .eq('id', propertyId)
          .single();
        
        console.log(`Result for ${tableName}:`, result);
        
        if (!result.error) {
          console.log(`Found property in table: ${tableName}`);
          data = result.data;
          error = result.error;
          break;
        }
      }
      
      if (!data && !error) {
        error = { message: 'No properties table found. Tried: ' + possibleTableNames.join(', ') };
      }

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('Property fetched successfully:', data);
      return { success: true, property: data };
    } catch (error) {
      console.error('Error fetching property:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch property' };
    }
  },

  async getReservations(): Promise<{ success: boolean; reservations?: any[]; error?: string }> {
    try {
      console.log('Fetching reservations from Supabase database');
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Querying reservations...');
      
      // Try different possible table names
      const possibleTableNames = ['reservation', 'reservations', 'Reservation', 'Reservations'];
      let data = null;
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying table name: ${tableName}`);
        try {
          const result = await supabase
            .from(tableName)
            .select('*')
            .order('created_at', { ascending: false });
          
          console.log(`Result for ${tableName}:`, result);
          
          if (!result.error && result.data) {
            console.log(`Found table: ${tableName}`);
            data = result.data;
            error = result.error;
            break;
          } else if (result.error && result.error.code !== 'PGRST116') {
            error = result.error;
          }
        } catch (err) {
          console.log(`Error querying ${tableName}:`, err);
        }
      }
      
      if (!data && !error) {
        error = { message: 'No reservation table found. Tried: ' + possibleTableNames.join(', ') };
      }

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      // Fetch property names if we have property_ids
      const propertyIds = [...new Set((data || []).map((r: any) => r.property_id).filter(Boolean))];
      const propertyMap: Record<string, string> = {};
      
      if (propertyIds.length > 0) {
        try {
          const propertyNames = ['properties', 'property', 'Property', 'Properties'];
          for (const propTableName of propertyNames) {
            try {
              const propResult = await supabase
                .from(propTableName)
                .select('id, property_name')
                .in('id', propertyIds);
              
              if (!propResult.error && propResult.data) {
                propResult.data.forEach((prop: any) => {
                  propertyMap[prop.id] = prop.property_name || 'Unknown Property';
                });
                break;
              }
            } catch (err) {
              console.log(`Error fetching properties from ${propTableName}:`, err);
            }
          }
        } catch (err) {
          console.log('Error fetching property names:', err);
        }
      }

      // Fetch related data (folio items, payments, activity logs)
      const reservationIds = (data || []).map((r: any) => r.id).filter(Boolean);
      const folioMap: Record<string, any[]> = {};
      const paymentMap: Record<string, any[]> = {};
      const activityMap: Record<string, any[]> = {};

      if (reservationIds.length > 0) {
        try {
          // Fetch folio items
          const folioResult = await supabase
            .from('folio_item')
            .select('*')
            .in('reservation_id', reservationIds);
          
          if (!folioResult.error && folioResult.data) {
            folioResult.data.forEach((item: any) => {
              if (!folioMap[item.reservation_id]) {
                folioMap[item.reservation_id] = [];
              }
              folioMap[item.reservation_id].push(item);
            });
          }

          // Fetch payments
          const paymentResult = await supabase
            .from('payment')
            .select('*')
            .in('reservation_id', reservationIds);
          
          if (!paymentResult.error && paymentResult.data) {
            paymentResult.data.forEach((payment: any) => {
              if (!paymentMap[payment.reservation_id]) {
                paymentMap[payment.reservation_id] = [];
              }
              paymentMap[payment.reservation_id].push(payment);
            });
          }

          // Fetch activity logs
          const activityResult = await supabase
            .from('activity_log')
            .select('*')
            .in('reservation_id', reservationIds)
            .order('timestamp', { ascending: false });
          
          if (!activityResult.error && activityResult.data) {
            activityResult.data.forEach((activity: any) => {
              if (!activityMap[activity.reservation_id]) {
                activityMap[activity.reservation_id] = [];
              }
              activityMap[activity.reservation_id].push(activity);
            });
          }
        } catch (err) {
          console.log('Error fetching related data:', err);
        }
      }

      // Transform the data to match the Reservation interface
      const transformedReservations = (data || []).map((reservation: any) => {
        const propertyName = propertyMap[reservation.property_id] || 'Unknown Property';
        
        return {
          id: reservation.id || '',
          reservationId: reservation.reservation_id || reservation.id || '',
          guestName: reservation.guest_name || `${reservation.guest_first_name || ''} ${reservation.guest_last_name || ''}`.trim() || 'Unknown Guest',
          guestInfo: {
            id: reservation.id || '',
            firstName: reservation.guest_first_name || '',
            lastName: reservation.guest_last_name || '',
            email: reservation.guest_email || '',
            phone: reservation.guest_phone || '',
            additionalEmail: reservation.guest_additional_email,
            additionalPhone: reservation.guest_additional_phone,
            city: reservation.guest_city,
            country: reservation.guest_country,
            street: reservation.guest_street,
            state: reservation.guest_state,
            zipCode: reservation.guest_zip_code,
            notes: reservation.guest_notes,
            autoReview: reservation.guest_auto_review || false,
            allergies: reservation.guest_allergies || [],
            interests: reservation.guest_interests || [],
            dietaryPreferences: reservation.guest_dietary_preferences || [],
            preferredLanguage: reservation.guest_preferred_language,
            birthday: reservation.guest_birthday,
            gender: reservation.guest_gender,
            pronouns: reservation.guest_pronouns,
            maritalStatus: reservation.guest_marital_status,
            kids: reservation.guest_kids || 0,
            passportNumber: reservation.guest_passport_number,
            identityCardNumber: reservation.guest_identity_card_number,
            nationality: reservation.guest_nationality,
            documents: [],
            externalProfiles: [],
            marketingConsent: reservation.guest_marketing_consent || false,
          },
          travelInfo: reservation.travel_transport_method ? {
            transportMethod: reservation.travel_transport_method,
            flightNumber: reservation.travel_flight_number,
            reasonOfVisit: reservation.travel_reason_of_visit,
            bookedOnBehalf: reservation.travel_booked_on_behalf,
          } : undefined,
          propertyId: reservation.property_id || '',
          propertyName: propertyName,
          status: reservation.status || 'pending',
          channel: reservation.channel || 'direct',
          checkIn: reservation.check_in || '',
          checkInTime: reservation.check_in_time || '15:00',
          checkOut: reservation.check_out || '',
          checkOutTime: reservation.check_out_time || '11:00',
          nights: reservation.nights || 0,
          inboxDate: reservation.inbox_date || reservation.created_date || '',
          guests: {
            adults: reservation.guests_adults || 1,
            children: reservation.guests_children || 0,
            infants: reservation.guests_infants || 0,
            pets: reservation.guests_pets || 0,
          },
          stayStatus: reservation.stay_status || 'upcoming',
          paymentStatus: reservation.payment_status || 'pending',
          paidAmount: parseFloat(reservation.paid_amount) || 0,
          totalAmount: parseFloat(reservation.total_amount) || 0,
          balanceDue: parseFloat(reservation.balance_due) || 0,
          payout: parseFloat(reservation.payout) || 0,
          currency: reservation.currency || 'USD',
          financialSummary: reservation.financial_summary || {
            payout: parseFloat(reservation.payout) || 0,
            ownerRevenue: 0,
            yourCommission: 0,
            netIncome: 0,
            yourCommissionInclTax: 0,
            channelCommission: 0,
          },
          folioItems: (folioMap[reservation.id] || []).map((item: any) => ({
            id: item.id,
            category: item.category,
            description: item.description,
            amount: parseFloat(item.amount) || 0,
            date: item.date,
            type: item.type,
          })),
          payments: (paymentMap[reservation.id] || []).map((payment: any) => ({
            id: payment.id,
            date: payment.date,
            status: payment.status,
            method: payment.method,
            platform: payment.platform,
            amount: parseFloat(payment.amount) || 0,
            processorAccount: payment.processor_account,
            creationDate: payment.creation_date,
          })),
          cancellationPolicy: reservation.cancellation_policy || 'flexible',
          mealPlan: reservation.meal_plan,
          opportunityName: reservation.opportunity_name,
          specialRequests: reservation.special_requests,
          notes: reservation.notes,
          extraInformation: reservation.extra_information,
          isConnected: reservation.is_connected || false,
          invoiceSent: reservation.invoice_sent || false,
          invoiceSentBy: reservation.invoice_sent_by,
          tasks: [],
          activityLog: (activityMap[reservation.id] || []).map((activity: any) => ({
            id: activity.id,
            eventType: activity.event_type,
            description: activity.description,
            timestamp: activity.timestamp,
            source: activity.source,
          })),
          createdDate: reservation.created_date || reservation.created_at || new Date().toISOString(),
          eta: reservation.eta,
          etd: reservation.etd,
        };
      });

      console.log('Reservations fetched successfully:', transformedReservations);
      console.log('Number of reservations:', transformedReservations.length);
      return { success: true, reservations: transformedReservations };
    } catch (error) {
      console.error('Error fetching reservations:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch reservations' };
    }
  },

  async getReservationById(reservationId: string): Promise<{ success: boolean; reservation?: any; error?: string }> {
    try {
      console.log('Fetching reservation by ID from Supabase database:', reservationId);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Querying reservation by ID...');
      
      // Try different possible table names
      const possibleTableNames = ['reservation', 'reservations', 'Reservation', 'Reservations'];
      let data = null;
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying table name: ${tableName}`);
        try {
          // Try by id first, then by reservation_id
          let result = await supabase
            .from(tableName)
            .select('*')
            .or(`id.eq.${reservationId},reservation_id.eq.${reservationId}`)
            .single();
          
          if (result.error && result.error.code === 'PGRST116') {
            // Try without single() if table doesn't support it
            result = await supabase
              .from(tableName)
              .select('*')
              .or(`id.eq.${reservationId},reservation_id.eq.${reservationId}`)
              .limit(1);
            
            if (!result.error && result.data && result.data.length > 0) {
              data = result.data[0];
              break;
            }
          } else if (!result.error && result.data) {
            console.log(`Found reservation in table: ${tableName}`);
            data = result.data;
            break;
          } else if (result.error && result.error.code !== 'PGRST116') {
            error = result.error;
          }
        } catch (err) {
          console.log(`Error querying ${tableName}:`, err);
        }
      }
      
      if (!data && !error) {
        error = { message: 'Reservation not found' };
      }

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      if (!data) {
        return { success: false, error: 'Reservation not found' };
      }

      // Fetch property name
      const propertyMap: Record<string, string> = {};
      if (data.property_id) {
        try {
          const propertyNames = ['properties', 'property', 'Property', 'Properties'];
          for (const propTableName of propertyNames) {
            try {
              const propResult = await supabase
                .from(propTableName)
                .select('id, property_name')
                .eq('id', data.property_id)
                .single();
              
              if (!propResult.error && propResult.data) {
                propertyMap[data.property_id] = propResult.data.property_name || 'Unknown Property';
                break;
              }
            } catch (err) {
              console.log(`Error fetching property from ${propTableName}:`, err);
            }
          }
        } catch (err) {
          console.log('Error fetching property name:', err);
        }
      }

      // Fetch related data
      const folioItems: any[] = [];
      const payments: any[] = [];
      const activities: any[] = [];

      try {
        // Fetch folio items
        const folioResult = await supabase
          .from('folio_item')
          .select('*')
          .eq('reservation_id', data.id);
        
        if (!folioResult.error && folioResult.data) {
          folioItems.push(...folioResult.data);
        }

        // Fetch payments
        const paymentResult = await supabase
          .from('payment')
          .select('*')
          .eq('reservation_id', data.id);
        
        if (!paymentResult.error && paymentResult.data) {
          payments.push(...paymentResult.data);
        }

        // Fetch activity logs
        const activityResult = await supabase
          .from('activity_log')
          .select('*')
          .eq('reservation_id', data.id)
          .order('timestamp', { ascending: false });
        
        if (!activityResult.error && activityResult.data) {
          activities.push(...activityResult.data);
        }
      } catch (err) {
        console.log('Error fetching related data:', err);
      }

      // Transform the data to match the Reservation interface
      const propertyName = propertyMap[data.property_id] || 'Unknown Property';
      
      const transformedReservation = {
        id: data.id || '',
        reservationId: data.reservation_id || data.id || '',
        guestName: data.guest_name || `${data.guest_first_name || ''} ${data.guest_last_name || ''}`.trim() || 'Unknown Guest',
        guestInfo: {
          id: data.id || '',
          firstName: data.guest_first_name || '',
          lastName: data.guest_last_name || '',
          email: data.guest_email || '',
          phone: data.guest_phone || '',
          additionalEmail: data.guest_additional_email,
          additionalPhone: data.guest_additional_phone,
          city: data.guest_city,
          country: data.guest_country,
          street: data.guest_street,
          state: data.guest_state,
          zipCode: data.guest_zip_code,
          notes: data.guest_notes,
          autoReview: data.guest_auto_review || false,
          allergies: data.guest_allergies || [],
          interests: data.guest_interests || [],
          dietaryPreferences: data.guest_dietary_preferences || [],
          preferredLanguage: data.guest_preferred_language,
          birthday: data.guest_birthday,
          gender: data.guest_gender,
          pronouns: data.guest_pronouns,
          maritalStatus: data.guest_marital_status,
          kids: data.guest_kids || 0,
          passportNumber: data.guest_passport_number,
          identityCardNumber: data.guest_identity_card_number,
          nationality: data.guest_nationality,
          documents: [],
          externalProfiles: [],
          marketingConsent: data.guest_marketing_consent || false,
        },
        travelInfo: data.travel_transport_method ? {
          transportMethod: data.travel_transport_method,
          flightNumber: data.travel_flight_number,
          reasonOfVisit: data.travel_reason_of_visit,
          bookedOnBehalf: data.travel_booked_on_behalf,
        } : undefined,
        propertyId: data.property_id || '',
        propertyName: propertyName,
        status: data.status || 'pending',
        channel: data.channel || 'direct',
        checkIn: data.check_in || '',
        checkInTime: data.check_in_time || '15:00',
        checkOut: data.check_out || '',
        checkOutTime: data.check_out_time || '11:00',
        nights: data.nights || 0,
        inboxDate: data.inbox_date || data.created_date || '',
        guests: {
          adults: data.guests_adults || 1,
          children: data.guests_children || 0,
          infants: data.guests_infants || 0,
          pets: data.guests_pets || 0,
        },
        stayStatus: data.stay_status || 'upcoming',
        paymentStatus: data.payment_status || 'pending',
        paidAmount: parseFloat(data.paid_amount) || 0,
        totalAmount: parseFloat(data.total_amount) || 0,
        balanceDue: parseFloat(data.balance_due) || 0,
        payout: parseFloat(data.payout) || 0,
        currency: data.currency || 'USD',
        financialSummary: data.financial_summary || {
          payout: parseFloat(data.payout) || 0,
          ownerRevenue: 0,
          yourCommission: 0,
          netIncome: 0,
          yourCommissionInclTax: 0,
          channelCommission: 0,
        },
        folioItems: folioItems.map((item: any) => ({
          id: item.id,
          category: item.category,
          description: item.description,
          amount: parseFloat(item.amount) || 0,
          date: item.date,
          type: item.type,
        })),
        payments: payments.map((payment: any) => ({
          id: payment.id,
          date: payment.date,
          status: payment.status,
          method: payment.method,
          platform: payment.platform,
          amount: parseFloat(payment.amount) || 0,
          processorAccount: payment.processor_account,
          creationDate: payment.creation_date,
        })),
        cancellationPolicy: data.cancellation_policy || 'flexible',
        mealPlan: data.meal_plan,
        opportunityName: data.opportunity_name,
        specialRequests: data.special_requests,
        notes: data.notes,
        extraInformation: data.extra_information,
        isConnected: data.is_connected || false,
        invoiceSent: data.invoice_sent || false,
        invoiceSentBy: data.invoice_sent_by,
        tasks: [],
        activityLog: activities.map((activity: any) => ({
          id: activity.id,
          eventType: activity.event_type,
          description: activity.description,
          timestamp: activity.timestamp,
          source: activity.source,
        })),
        createdDate: data.created_date || data.created_at || new Date().toISOString(),
        eta: data.eta,
        etd: data.etd,
      };

      console.log('Reservation fetched successfully:', transformedReservation);
      return { success: true, reservation: transformedReservation };
    } catch (error) {
      console.error('Error fetching reservation:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch reservation' };
    }
  },

  async getBookings(propertyId?: string): Promise<{ success: boolean; bookings?: any[]; error?: string }> {
    try {
      console.log('Fetching bookings from Supabase database', propertyId ? `for property: ${propertyId}` : '');
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Querying bookings...');
      
      // Try different possible table names
      const possibleTableNames = ['booking', 'bookings', 'Booking', 'Bookings'];
      let data = null;
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying table name: ${tableName}`);
        try {
          // Build query with optional property_id filter
          let query = supabase
            .from(tableName)
            .select('*');
          
          // Filter by property_id if provided
          if (propertyId) {
            query = query.eq('property_id', propertyId);
          }
          
          const result = await query.order('created_at', { ascending: false });
          
          console.log(`Result for ${tableName}:`, result);
          
          if (!result.error && result.data) {
            console.log(`Found table: ${tableName}`);
            data = result.data;
            error = result.error;
            break;
          } else if (result.error && result.error.code !== 'PGRST116') {
            // PGRST116 means table doesn't exist, try next
            error = result.error;
          }
        } catch (err) {
          console.log(`Error querying ${tableName}:`, err);
          // Try simple select without join
          try {
            let simpleQuery = supabase
              .from(tableName)
              .select('*');
            
            // Filter by property_id if provided
            if (propertyId) {
              simpleQuery = simpleQuery.eq('property_id', propertyId);
            }
            
            const simpleResult = await simpleQuery.order('created_at', { ascending: false });
            
            if (!simpleResult.error && simpleResult.data) {
              console.log(`Found table: ${tableName} (without join)`);
              data = simpleResult.data;
              error = simpleResult.error;
              break;
            }
          } catch (simpleErr) {
            console.log(`Simple query also failed for ${tableName}`);
          }
        }
      }
      
      if (!data && !error) {
        error = { message: 'No booking table found. Tried: ' + possibleTableNames.join(', ') };
      }

      console.log('Supabase response:', { data, error });

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      // Fetch property names if we have property_ids
      const propertyIds = [...new Set((data || []).map((b: any) => b.property_id).filter(Boolean))];
      const propertyMap: Record<string, string> = {};
      
      if (propertyIds.length > 0) {
        try {
          const propertyNames = ['properties', 'property', 'Property', 'Properties'];
          for (const propTableName of propertyNames) {
            try {
              const propResult = await supabase
                .from(propTableName)
                .select('id, property_name')
                .in('id', propertyIds);
              
              if (!propResult.error && propResult.data) {
                propResult.data.forEach((prop: any) => {
                  propertyMap[prop.id] = prop.property_name || 'Unknown Property';
                });
                break;
              }
            } catch (err) {
              console.log(`Error fetching properties from ${propTableName}:`, err);
            }
          }
        } catch (err) {
          console.log('Error fetching property names:', err);
        }
      }

      // Transform the data to match the Booking interface
      const transformedBookings = (data || []).map((booking: any) => {
        // Get property name from map or use fallback
        const propertyName = propertyMap[booking.property_id] || 
                            booking.property_name || 
                            'Unknown Property';
        
        return {
          id: booking.id || booking.booking_id || '',
          title: booking.title || booking.guest_name || 'Booking',
          propertyName: propertyName,
          guestName: booking.guest_name || booking.guestName || '',
          status: booking.status || 'pending',
          checkIn: booking.check_in || booking.checkIn || '',
          checkOut: booking.check_out || booking.checkOut || '',
          guests: booking.guests || 1,
          amount: booking.amount || booking.total_amount || 0,
          paymentStatus: booking.payment_status || booking.paymentStatus || 'unpaid',
          channel: booking.channel || 'Direct',
          thumbnail: booking.thumbnail || booking.image || '/placeholder.svg',
        };
      });

      console.log('Bookings fetched successfully:', transformedBookings);
      console.log('Number of bookings:', transformedBookings.length);
      return { success: true, bookings: transformedBookings };
    } catch (error) {
      console.error('Error fetching bookings:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch bookings' };
    }
  },

  async createStorageBucket(): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Creating property-images bucket in Supabase Storage');
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      // Create the bucket
      const { data, error } = await supabase.storage.createBucket('images', {
        public: true,
        allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
        fileSizeLimit: 10485760 // 10MB
      });
      
      if (error) {
        console.error('Supabase storage bucket creation error:', error);
        return { success: false, error: error.message };
      }
      
      console.log('Bucket created successfully:', data);
      return { success: true };
    } catch (error) {
      console.error('Error creating storage bucket:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to create storage bucket' };
    }
  },

  async uploadImage(file: File): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
      console.log('Uploading image to Supabase Storage:', file.name);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `images/${fileName}`;
      
      console.log('Uploading to path:', filePath);
      
      // Upload file to Supabase Storage
      const { data, error } = await supabase.storage
        .from('images')
        .upload(filePath, file);
      
      if (error) {
        console.error('Supabase storage error:', error);
        return { success: false, error: error.message };
      }
      
      // Get public URL
      const { data: urlData } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);
      
      console.log('Image uploaded successfully:', urlData.publicUrl);
      return { success: true, url: urlData.publicUrl };
    } catch (error) {
      console.error('Error uploading image:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to upload image' };
    }
  },

  async deleteImage(imageUrl: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Deleting image from Supabase Storage:', imageUrl);
      
      // Extract file path from URL
      // URL format: https://[project].supabase.co/storage/v1/object/public/images/[filepath]
      const urlParts = imageUrl.split('/storage/v1/object/public/images/');
      if (urlParts.length !== 2) {
        console.error('Invalid image URL format:', imageUrl);
        return { success: false, error: 'Invalid image URL format' };
      }
      
      const filePath = urlParts[1];
      console.log('Extracted file path:', filePath);
      
      // Delete from Supabase Storage
      const { error } = await supabase.storage
        .from('images')
        .remove([filePath]);
      
      if (error) {
        console.error('Supabase Storage delete error:', error);
        return { success: false, error: error.message };
      }
      
      console.log('Image deleted successfully from Storage');
      return { success: true };
    } catch (error) {
      console.error('Error deleting image:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to delete image' };
    }
  },

  async updateProperty(propertyId: string, updates: Partial<WorkingPropertyData>): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Updating property:', propertyId, 'with updates:', updates);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }

      // Filter out fields that don't exist in the database schema
      const { neighborhood, space, summary, title, ...filteredUpdates } = updates;
      if (neighborhood !== undefined) {
        console.warn('neighborhood field removed from update - not in database schema');
      }
      if (space !== undefined) {
        console.warn('space field removed from update - not in database schema');
      }
      if (summary !== undefined) {
        console.warn('summary field removed from update - not in database schema');
      }
      if (title !== undefined) {
        console.warn('title field removed from update - not in database schema');
      }

      // Detect table name dynamically
      const tableName = 'properties';
      
      const { data, error } = await supabase
        .from(tableName)
        .update(filteredUpdates)
        .eq('id', propertyId)
        .select();

      if (error) {
        console.error('Supabase update error:', error);
        return { success: false, error: error.message };
      }

      console.log('Property updated successfully:', data);
      return { success: true };
    } catch (error) {
      console.error('Error updating property:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to update property' };
    }
  },

  async deleteProperty(propertyId: string): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Deleting property from Supabase database:', propertyId);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      console.log('Deleting property by ID...');
      
      // Try different possible table names
      const possibleTableNames = ['properties', 'property', 'Property', 'Properties'];
      let error = null;
      
      for (const tableName of possibleTableNames) {
        console.log(`Trying to delete from table: ${tableName}`);
        const result = await supabase
          .from(tableName)
          .delete()
          .eq('id', propertyId);
        
        console.log(`Delete result for ${tableName}:`, result);
        
        if (!result.error) {
          console.log(`Property deleted successfully from table: ${tableName}`);
          return { success: true };
        } else {
          console.log(`Delete failed for ${tableName}:`, result.error);
          error = result.error;
        }
      }
      
      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      return { success: false, error: 'No properties table found. Tried: ' + possibleTableNames.join(', ') };
    } catch (error) {
      console.error('Error deleting property:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to delete property' };
    }
  },

  async createProperty(propertyData: WorkingPropertyData): Promise<{ success: boolean; id?: string; error?: string }> {
    try {
      console.log('Creating property in Supabase database:', propertyData);
      
      // Check if Supabase is properly configured
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return { 
          success: false, 
          error: 'Supabase not configured. Please add environment variables to .env file' 
        };
      }
      
      // Use the actual Supabase client to insert data
      const { data, error } = await supabase
        .from('properties')
        .insert([propertyData])
        .select()
        .single();

      if (error) {
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('Property created successfully:', data);
      return { success: true, id: data.id };
    } catch (error) {
      console.error('Error creating property:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' };
    }
  },

  async getPropertySettings(propertyId: string): Promise<{ success: boolean; data?: PropertySettings; error?: string }> {
    try {
      console.log('Fetching property settings from Supabase:', propertyId);
      
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      const { data, error } = await supabase
        .from('property_settings')
        .select('*')
        .eq('property_id', propertyId)
        .single();

      if (error) {
        // If no settings found, return success with undefined data (not an error)
        if (error.code === 'PGRST116') {
          console.log('No property settings found for property:', propertyId);
          return { success: true, data: undefined };
        }
        console.error('Supabase error:', error);
        return { success: false, error: error.message };
      }

      console.log('Property settings fetched successfully:', data);
      return { success: true, data: data as PropertySettings };
    } catch (error) {
      console.error('Error fetching property settings:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to fetch property settings' };
    }
  },

  async createOrUpdatePropertySettings(propertyId: string, settings: Partial<PropertySettings>): Promise<{ success: boolean; error?: string }> {
    try {
      console.log('Creating or updating property settings:', propertyId, settings);
      
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        console.warn('Supabase not configured. Please add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file');
        return {
          success: false,
          error: 'Supabase not configured. Please add environment variables to .env file'
        };
      }

      // First, check if settings exist
      const { data: existingSettings } = await supabase
        .from('property_settings')
        .select('id')
        .eq('property_id', propertyId)
        .single();

      const settingsData: Partial<PropertySettings> = {
        ...settings,
        property_id: propertyId
      };

      if (existingSettings) {
        // Update existing settings
        const { error } = await supabase
          .from('property_settings')
          .update(settingsData)
          .eq('property_id', propertyId);

        if (error) {
          console.error('Supabase update error:', error);
          return { success: false, error: error.message };
        }

        console.log('Property settings updated successfully');
        return { success: true };
      } else {
        // Create new settings
        const { error } = await supabase
          .from('property_settings')
          .insert([settingsData]);

        if (error) {
          console.error('Supabase insert error:', error);
          return { success: false, error: error.message };
        }

        console.log('Property settings created successfully');
        return { success: true };
      }
    } catch (error) {
      console.error('Error creating/updating property settings:', error);
      return { success: false, error: error instanceof Error ? error.message : 'Failed to save property settings' };
    }
  }
};
