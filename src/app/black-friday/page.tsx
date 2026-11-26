'use client';

import React, { useState } from 'react';
import { ShieldCheck, Dumbbell, Code2, Film, CheckCircle2, ArrowRight, Loader2, Sparkles, PhoneCall, Gift, Zap } from 'lucide-react';

interface PathOffer {
  key: string;
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: any;
  tone: 'signal' | 'pulse' | 'warning';
  features: string[];
  guarantee: string;
}

const PATHS: PathOffer[] = [
  {
    key: 'protect',
    number: '01',
    badge: 'FOR BUSINESSES, CHURCHES & VENUES',
    title: 'PROTECT',
    subtitle: 'NouchiX Physical & Cyber Defensive Hardening',
    icon: ShieldCheck,
    tone: 'signal',
    features: [
      '$150 Security Strategy Session: your top risks ranked across the door, the network, and your AI tools.',
      'Live 45-minute staff briefing on scams, cloned voices, and tailgating (up to 25 people, certificates included).',
      'Physical & cyber audit: inspection of cameras, smart locks, and admin accounts for default or shared passwords.',
      'One-page prioritized 90-day fix plan.',
      'The full $500 credited toward any comprehensive assessment booked by 1/31.',
    ],
    guarantee: "If you don't walk away with at least 3 actionable fixes you can make this month, you get the full $500 back.",
  },
  {
    key: 'train',
    number: '02',
    badge: '1-ON-1 MINDSET, BODY & CYBER ELITE',
    title: 'TRAIN',
    subtitle: 'KONE Method (Martial Arts, Mindset & Tech Power)',
    icon: Dumbbell,
    tone: 'pulse',
    features: [
      '5 one-on-one sessions mixing martial arts fitness, MMA combat mechanics, and NLP mindset coaching.',
      'A hands-on crashcourse in AI, practical cybersecurity, and vibe coding to solve problems and create income.',
      'Personalized daily training, nutrition, and discipline habits protocol.',
      'Bonus: Bring a training partner to one session for free.',
      'Bonus: Guaranteed VIP seat at my next group self-defense seminar.',
    ],
    guarantee: "If you don't feel sharper, more capable, and stronger after session 4, session 5 is free and I'll refund the rest.",
  },
  {
    key: 'build',
    number: '03',
    badge: 'PROTOTYPING & SYSTEM AUTOMATION',
    title: 'BUILD',
    subtitle: 'Vibe Coding for Business (2-Hour Co-Build)',
    icon: Code2,
    tone: 'signal',
    features: [
      'A 2-hour 1-on-1 intensive co-build session where we engineer one live working tool for your business (intake form, sign-in log, automated tracker).',
      'Comprehensive security review: secrets management, authentication, and data exposure protection.',
      'Production safety checklist so you and your team can continue building with AI tools.',
      '30 days of direct email advisory for questions, maintenance, and expansions.',
    ],
    guarantee: 'If we don\'t finish a working, deployable tool in the session, we book a second session at zero charge.',
  },
  {
    key: 'film',
    number: '04',
    badge: 'CULTURE, MEDIA & BRAND SPONSORSHIP',
    title: 'BACK THE FILM',
    subtitle: 'The Ghost Runner + Bump Sovereign Cinema',
    icon: Film,
    tone: 'pulse',
    features: [
      'Your name or company logo featured prominently in the end credits as an official "Founding Sponsor".',
      'Your logo and direct link anchored on the official Bump sponsor directory.',
      'Dedicated shout-out in a @philly_robinhood behind-the-scenes production reel.',
      'VIP invitation to the exclusive private premiere watch event.',
    ],
    guarantee: "If the film doesn't premiere by its scheduled premiere date, you receive an immediate 100% refund.",
  },
];

export default function BlackFridayShopPage() {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const handleInstantBuy = async (pathKey: string) => {
    setLoadingKey(pathKey);
    try {
      const res = await fetch('/api/black-friday-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pathKey }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Failed to initiate checkout session.');
      }
    } catch (err: any) {
      alert(err.message || 'Error connecting to payment provider.');
    } finally {
      setLoadingKey(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Campaign Header */}
      <div className="text-center space-y-5 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase bg-signal/15 text-signal border border-signal/30">
          <Zap className="w-3.5 h-3.5 fill-current" /> Black Friday Sovereign Window
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
          PICK YOUR PATH.
        </h1>
        <p className="text-xl sm:text-2xl font-mono text-signal font-bold">
          $500 Flat · Strictly 5 Spots Per Path
        </p>
        <p className="text-sm text-ink-300 font-mono">
          Friday 11.27 through Monday 11.30 at 11:59 PM ET. Once 5 spots fill, checkout automatically closes.
        </p>
      </div>

      {/* The 4 Paths Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PATHS.map((path) => {
          const Icon = path.icon;
          const isLoading = loadingKey === path.key;

          return (
            <div
              key={path.key}
              className="bg-grille border border-ink-800 hover:border-ink-700 rounded-3xl p-8 flex flex-col justify-between transition relative overflow-hidden group shadow-xl"
            >
              <div className="space-y-6">
                {/* Header Block */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-bold text-signal px-2.5 py-0.5 rounded-md bg-ink-900 border border-ink-800">
                        {path.number}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold">
                        {path.badge}
                      </span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white tracking-tight">{path.title}</h2>
                    <p className="text-xs text-ink-300 mt-0.5">{path.subtitle}</p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-ink-900 border border-ink-800 flex items-center justify-center text-signal group-hover:scale-105 transition">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Price Display */}
                <div className="py-4 border-y border-ink-850 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold font-mono text-white">$500</span>
                    <span className="text-xs font-mono text-ink-500 uppercase">One-Time / Full Access</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-pulse px-2.5 py-1 rounded-full bg-pulse/15 border border-pulse/30">
                    5 Spots Only
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 text-sm text-ink-200">
                  {path.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-signal flex-shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Guarantee Box */}
                <div className="p-4 rounded-xl bg-ink-950/80 border border-ink-800/80 text-xs text-ink-300 space-y-1">
                  <span className="font-bold text-white uppercase tracking-wider block">Our Guarantee</span>
                  <p className="italic leading-relaxed">{path.guarantee}</p>
                </div>
              </div>

              {/* Instant Action CTA */}
              <div className="pt-8">
                <button
                  onClick={() => handleInstantBuy(path.key)}
                  disabled={isLoading}
                  className="w-full py-4 rounded-2xl bg-signal hover:bg-signal-400 text-ink-950 font-bold text-base flex items-center justify-center gap-2 transition active:scale-98 disabled:opacity-50 shadow-lg shadow-signal/15"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Connecting to Stripe...
                    </>
                  ) : (
                    <>
                      Instant Buy · $500 (Secure Stripe Checkout)
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Universal Kicker & Referral Section */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-grille to-ink-900 border border-ink-800 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-2xl">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-signal">
            <Gift className="w-4 h-4" /> The Universal Kicker
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">Need to choose your path first?</h3>
          <p className="text-sm text-ink-300 leading-relaxed">
            Every path includes a <strong>complimentary 20-minute alignment call</strong> with Founder &amp; CEO Souhimbou "Cyber" Kone to map out your goals and customize your deliverables.
          </p>
          <div className="p-3.5 rounded-xl bg-ink-950 border border-ink-800 text-xs font-mono text-pulse flex items-center gap-2">
            <Sparkles className="w-4 h-4 flex-shrink-0" />
            <span>Referral Bonus: Get $100 cash back for every friend or business you refer who claims a spot.</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://calendly.com/cybersouhimbou"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-static hover:bg-white text-ink-950 font-bold text-sm flex items-center justify-center gap-2.5 transition shadow-lg"
          >
            <PhoneCall className="w-4 h-4" />
            Book 20-Min Call
          </a>
        </div>
      </div>
    </div>
  );
}

