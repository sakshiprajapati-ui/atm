import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  // Dynamic import ensures the module loads only at runtime — not during build
  const resendModule = await import('resend').catch(() => null);

  if (!resendModule) {
    return NextResponse.json(
      { success: false, error: 'Failed to load Resend module' },
      { status: 500 }
    );
  }

  const { Resend } = resendModule;
  const resend = new Resend(process.env.RESEND_API_KEY || '');

  try {
    const body = await req.json();
    const { to, subject, message } = body;

    if (!to || !subject || !message) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    }

    const data = await resend.emails.send({
      from: 'onboarding@resend.dev', // must be verified in Resend dashboard
      to,
      subject,
      html: `<p>${message}</p>`,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Email send failed:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
