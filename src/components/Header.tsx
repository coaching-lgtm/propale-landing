'use client';

import { ClientConfig } from '@/types';

interface HeaderProps {
  config: ClientConfig;
}

export default function Header({ config }: HeaderProps) {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{
        backgroundColor: `${config.colors.primary}f0`,
        borderColor: `${config.colors.primary}20`
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg"
              style={{
                backgroundColor: config.colors.accent,
                color: config.colors.primary
              }}
            >
              {config.contactName.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-semibold text-white">{config.contactName}</p>
              <p className="text-xs" style={{ color: config.colors.accent }}>Coaching Commercial</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm">
            <span
              className="px-3 py-1 rounded-full font-medium"
              style={{
                backgroundColor: config.colors.accent,
                color: config.colors.primary
              }}
            >
              {config.clientName}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
