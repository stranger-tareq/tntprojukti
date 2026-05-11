import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

// Initialize the Gemini AI client server-side
// Use the server-side GEMINI_API_KEY from environment variables
const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY 
});

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();
    
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
    }

    const chat = ai.chats.create({
      model: "gemini-3.1-pro-preview",
      config: {
        systemInstruction: "You are a customer support agent for a company that provides IT services (Web Design, Development, Digital Marketing, SEO, Office IT Infrastructure) and Visa Processing services. Your goal is to provide detailed information, guide users through service selection, and be politely professional. For complex queries or specific account/billing issues that you cannot handle, append the exact text '[ESCALATE_TO_HUMAN]' to the end of your response so the system can provide a direct human connection option to the user.",
      }
    });

    // Replay previous messages (if any, skipping the last one to be sent)
    for (let i = 0; i < messages.length - 1; i++) {
        const msg = messages[i];
        if (msg.sender === 'user') {
            await chat.sendMessage({ message: msg.text });
        }
    }
    
    // Get the user's latest message
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && lastMessage.sender === 'user') {
        const response = await chat.sendMessage({ message: lastMessage.text });
        return NextResponse.json({ 
            success: true, 
             text: response.text 
        });
    } else {
         return NextResponse.json({ error: 'Last message must be from user' }, { status: 400 });
    }
    
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing chat' },
      { status: 500 }
    );
  }
}
