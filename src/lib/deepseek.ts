export interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';

export const chatWithDeepSeek = async (messages: Message[]) => {
    const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY;

    if (!apiKey) {
        throw new Error('DeepSeek API Key is missing');
    }

    const response = await fetch(DEEPSEEK_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages,
            temperature: 0.7,
        }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to connect to DeepSeek');
    }

    const data = await response.json();
    return data.choices[0].message.content;
};
