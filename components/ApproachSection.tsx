'use client';

import { ApproachSection as ApproachSectionType } from '@/types';
import { Rocket, Users, RefreshCw, Puzzle } from 'lucide-react';

interface ApproachSectionProps {
  approach: ApproachSectionType;
  accentColor?: string;
}

export default function ApproachSection({ approach, accentColor = '#3b82f6' }: ApproachSectionProps) {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <p className="text-gray-700">{approach.intro}</p>

      {/* Cards: Philosophie & Participants */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Rocket className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-900">Philosophie</h3>
          </div>
          <p className="text-sm text-gray-600">{approach.philosophy}</p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: accentColor }}
            >
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-gray-900">Participants ciblés</h3>
          </div>
          <p className="text-sm text-gray-600">{approach.participants}</p>
        </div>
      </div>

      {/* Méthodologie */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <RefreshCw className="w-5 h-5" style={{ color: accentColor }} />
          <h3 className="font-semibold text-gray-900">Méthodologie</h3>
        </div>
        <div className="space-y-3">
          {approach.methodology.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-xl">{item.icon}</span>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Thématiques fil rouge */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Puzzle className="w-5 h-5" style={{ color: accentColor }} />
          <h3 className="font-semibold text-gray-900">Thématiques fil rouge</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {approach.themes.map((theme, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-sm font-medium text-white"
              style={{ backgroundColor: accentColor }}
            >
              {theme}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
