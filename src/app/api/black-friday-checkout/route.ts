import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';

export const OFFERS: Record<string, { title: string; priceCents: number; description: string }> = {
  protect: {
    title: '01 // PROTECT — Security Strategy & Staff Defense Briefing',
    priceCents: 50000,
    description: 'NouchiX risk ranking, live 45-min staff briefing (up to 25 people), cameras/smart locks check, 90-day fix plan, and full $500 credited toward future assessments.',
  },
  train: {
    title: '02 // TRAIN — KONE Method (Martial Arts, Mindset & AI/Cyber Mastery)',
    priceCents: 50000,
    description: '5 1-on-1 sessions mixing martial arts fitness, MMA, NLP mindset coaching, practical AI & cybersecurity vibe coding, personal habits plan, plus partner pass.',
  },
  build: {
    title: '03 // BUILD — Vibe Coding for Business (2-Hour Co-Build)',
    priceCents: 50000,
    description: '2-hour co-building session delivering one working business tool, security review (secrets/data exposure), safety checklist, and 30 days email support.',
  },
  film: {
    title: '04 // BACK THE FILM — The Ghost Runner + Bump Founding Sponsor',
    priceCents: 50000,
    description: 'End credits logo/name, Bump sponsor page inclusion, @philly_robinhood BTS reel shout-out, premiere event VIP invite.',
  },
};

export async function POST(req: NextRequest) {
  try {
    const { pathKey, customerEmail } = await req.json();

    const selectedOffer = OFFERS[pathKey];
    if (!selectedOffer) {
      return NextResponse.json({ error: 'Invalid path selected' }, { status: 400 });
    }

    const sessionParams: any = {
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'usd',
            unit_amount: selectedOffer.priceCents,
            product_data: {
              name: `BLACK FRIDAY: ${selectedOffer.title}`,
              description: selectedOffer.description,
            },
          },
          quantity: 1,
        },
      ],
      metadata: {
        campaign: 'black_friday_2026',
        path_key: pathKey,
        offer_title: selectedOffer.title,
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/black-friday?success=true&path=${pathKey}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/black-friday?canceled=true`,
    };

    if (customerEmail) {
      sessionParams.customer_email = customerEmail;
    }

    const session = await stripe.checkout.sessions.create(sessionParams);

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error('Black Friday Stripe Checkout Error:', err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

