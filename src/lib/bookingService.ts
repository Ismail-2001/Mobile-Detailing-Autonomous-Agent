import { supabase } from './supabase';
import { sendDiscordNotification } from './notifications';

export const processBooking = async (bookingData: any) => {
    try {
        // 1. Save to Supabase
        const { data: appointment, error } = await supabase
            .from('appointments')
            .insert([
                {
                    customer_name: bookingData.name,
                    phone: bookingData.phone,
                    service_type: bookingData.service,
                    vehicle_info: bookingData.vehicle,
                    scheduled_at: bookingData.dateTime,
                    location: bookingData.address,
                    status: 'pending'
                }
            ])
            .select();

        if (error) throw error;

        // 2. Send Discord Notification
        await sendDiscordNotification(bookingData);

        // 3. (Optional) Sync with Google Calendar would go here
        // For now, return success
        return appointment;

    } catch (error) {
        console.error('Booking Process Error:', error);
        throw error;
    }
};
