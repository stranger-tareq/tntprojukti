import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Only initialize if an API key is present
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (resend) {
      // Send the email using Resend
      const { data: emailData, error } = await resend.emails.send({
        // Since this is a demo, we might not have a verified domain. 
        // Using onboarding@resend.dev as per Resend docs for testing.
        // It will only send to the verified email address on the Resend account.
        from: 'TnT Projukti <onboarding@resend.dev>',
        to: email, // Sending to the user's email 
        subject: `Confirmation: We received your inquiry about ${subject}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <h2 style="color: #ea580c;">Thank you for contacting TnT Projukti!</h2>
            <p>Hi ${name},</p>
            <p>We have successfully received your inquiry regarding <strong>${subject}</strong>.</p>
            
            <p><strong>Your Message:</strong></p>
            <blockquote style="background-color: #f3f4f6; padding: 10px 15px; border-left: 4px solid #ea580c; border-radius: 4px;">
              ${message}
            </blockquote>
            
            <h3>Next Steps</h3>
            <p>Our team will review your message immediately. You can expect a response from one of our specialists within 24-48 business hours.</p>
            
            <p>In the meantime, if you need urgent assistance, please don't hesitate to reach us via WhatsApp at +8801572177768.</p>
            
            <p>Best regards,<br/>The TnT Projukti Team</p>
          </div>
        `,
      });

      if (error) {
        console.error('Resend API Error:', error);
        // We log the error, but we might still want to return a 500
        return NextResponse.json({ error: 'Failed to send confirmation email' }, { status: 500 });
      }
    } else {
      // Fallback for development without API Key configuration
      console.log('--- MOCK EMAIL SENDING ---');
      console.log(`To: ${email}`);
      console.log(`Subject: Confirmation: We received your inquiry about ${subject}`);
      console.log(`Hi ${name}, we have successfully received your inquiry...`);
      console.log('--------------------------');
      console.warn('RESEND_API_KEY is not configured in environment variables.');
    }

    return NextResponse.json({ success: true, message: 'Message received' });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { error: 'Internal server error while processing contact form' },
      { status: 500 }
    );
  }
}
