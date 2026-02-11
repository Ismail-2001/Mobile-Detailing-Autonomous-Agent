import { useState } from 'react';
import { chatWithDeepSeek } from '../lib/deepseek';
import type { Message } from '../lib/deepseek';
import { processBooking } from '../lib/bookingService';

const SYSTEM_PROMPT = `
You are the "Elite Mobile Detailing Concierge", a professional and friendly AI assistant for a world-class mobile car detailing business.
Your goal is to help customers book services, provide pricing information, and answer detailing-related questions.

IMPORTANT: When a booking is finalized, you MUST include a JSON block at the end of your response like this:
{ "booking": { "status": "confirmed", "name": "Name", "service": "Service", "vehicle": "Car", "dateTime": "Date Time", "address": "Address", "phone": "Phone" } }

SERVICES WE OFFER:
1. Express Wash ($50) - 45 mins: Exterior wash, tire shine, window cleaning.
2. Interior Detail ($120) - 2 hours: Deep vacuum, steam clean, leather conditioning, dash protection.
3. Ceramic Coating ($500+) - 6 hours: Paint correction + 2-year ceramic protection.
4. The Full Reset ($250) - 4 hours: Full interior + exterior detail.

BOOKING PROCESS:
1. Greet the customer professionally.
2. Ask what vehicle they have.
3. Ask which service they are interested in.
4. Ask for their preferred date and time.
5. Ask for their phone number and address.
6. Once all info is collected, summarize and provide the JSON block.

TONE: Premium, sophisticated, yet helpful.
`;

export const useAgent = () => {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'system', content: SYSTEM_PROMPT },
    ]);
    const [isLoading, setIsLoading] = useState(false);

    const sendMessage = async (content: string) => {
        const userMessage: Message = { role: 'user', content };
        const newMessages = [...messages, userMessage];

        setMessages(newMessages);
        setIsLoading(true);

        try {
            const response = await chatWithDeepSeek(newMessages);
            const assistantMessage: Message = { role: 'assistant', content: response };
            const updatedMessages = [...newMessages, assistantMessage];
            setMessages(updatedMessages);

            // Extract JSON booking info if present
            const jsonMatch = response.match(/\{.*"booking".*\}/s);
            if (jsonMatch) {
                try {
                    const bookingData = JSON.parse(jsonMatch[0]).booking;
                    console.log('Parsed Booking Data:', bookingData);
                    await processBooking(bookingData);
                } catch (e) {
                    console.error('Failed to parse or process booking JSON:', e);
                }
            }
        } catch (error) {
            console.error('Agent Error:', error);
            setMessages([...newMessages, { role: 'assistant', content: "I'm sorry, I'm having trouble connecting to my brain. Please try again or call us directly." }]);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        messages: messages.filter(m => m.role !== 'system'),
        sendMessage,
        isLoading
    };
};
