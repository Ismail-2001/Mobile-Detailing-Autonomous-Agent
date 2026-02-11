export const sendDiscordNotification = async (bookingDetails: any) => {
    const webhookUrl = import.meta.env.VITE_DISCORD_WEBHOOK_URL;
    if (!webhookUrl) return;

    const message = {
        embeds: [{
            title: "🚗 New Detailing Booking!",
            color: 0xcfa86e, // Gold
            fields: [
                { name: "Customer", value: bookingDetails.name || "Unknown", inline: true },
                { name: "Service", value: bookingDetails.service || "N/A", inline: true },
                { name: "Vehicle", value: bookingDetails.vehicle || "N/A", inline: true },
                { name: "Date/Time", value: bookingDetails.dateTime || "N/A" },
                { name: "Location", value: bookingDetails.address || "N/A" },
                { name: "Phone", value: bookingDetails.phone || "N/A" }
            ],
            footer: { text: "Elite Mobile Detailing Agent" },
            timestamp: new Date().toISOString()
        }]
    };

    try {
        await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(message)
        });
    } catch (error) {
        console.error('Discord Notification Error:', error);
    }
};
