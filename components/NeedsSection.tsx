'use client';

import { NeedsSection as NeedsSectionType } from '@/types';
import { AlertCircle, Target } from 'lucide-react';

interface NeedsSectionProps {
  needs: NeedsSectionType;
  accentColor?: string;
}

export default function NeedsSection({ needs, accentColor = '#3b82f6' }: NeedsSectionProps) {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <p className="text-gray-700">{needs.intro}</p>

      {/* Items */}
      <div className="space-y-4">
        {needs.items.map((item, i) => (
          <div
            key={i}
            className="bg-gray-50 rounded-xl p-5 border border-gray-100"
          >
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <span
                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: accentColor }}
              >
                {i + 1}
              </span>
              {item.title}
            </h3>

            {item.problem && (
              <div className="flex items-start gap-2 mb-2">
                <AlertCircle className="w-4 h-4 mt-1 text-amber-500 flex-shrink-0" />
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-gray-700">Souci :</span> {item.problem}
                </p>
              </div>
            )}

            {item.expectation && (
              <div className="flex items-start gap-2">
                <Target className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: accentColor }} />
                <p className="text-sm text-gray-600">
                  <span className="font-medium text-gray-700">Attente :</span> {item.expectation}
                </p>
              </div>
            )}

            {item.details && item.details.length > 0 && (
              <ul className="mt-3 space-y-1 ml-6">
                {item.details.map((detail, j) => (
                  <li key={j} className="text-sm text-gray-600 flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: accentColor }}
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
