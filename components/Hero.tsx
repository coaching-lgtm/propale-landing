'use client';

import { WelcomeSection } from '@/types';

interface HeroProps {
  welcome: WelcomeSection;
  clientName: string;
  accentColor?: string;
  primaryColor?: string;
}

export default function Hero({
  welcome,
  clientName,
  accentColor = '#FAD728',
  primaryColor = '#1B2145'
}: HeroProps) {
  return (
    <section className="relative py-16 sm:py-24">
      {/* Gradient background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(ellipse at top, ${accentColor}, transparent 70%)`
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center px-4">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
          style={{
            backgroundColor: primaryColor,
            color: accentColor
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: accentColor }}
          />
          Espace de collaboration • {clientName}
        </div>

        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
          style={{ color: primaryColor }}
        >
          {welcome.title}
        </h1>

        {/* Paragraphs */}
        <div className="space-y-4 text-lg text-gray-600">
          {welcome.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* CTA Arrow */}
        <div className="mt-10 animate-bounce">
          <svg
            className="w-6 h-6 mx-auto"
            fill="none"
            stroke={accentColor}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
