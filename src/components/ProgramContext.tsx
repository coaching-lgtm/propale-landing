'use client';

import { ProgramContextSection } from '@/types';
import { Lightbulb, CheckCircle2 } from 'lucide-react';

interface ProgramContextProps {
  context: ProgramContextSection;
  accentColor?: string;
}

export default function ProgramContext({ context, accentColor = '#FAD728' }: ProgramContextProps) {
  return (
    <div className="space-y-6">
      {/* Intro */}
      <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-5 border border-gray-200">
        <div className="flex items-start gap-4">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          >
            <Lightbulb className="w-5 h-5 text-gray-900" />
          </div>
          <p className="text-gray-700 leading-relaxed">{context.intro}</p>
        </div>
      </div>

      {/* Changes */}
      <div className="grid gap-4 sm:grid-cols-2">
        {context.changes.map((change, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 mt-0.5 flex-shrink-0"
                style={{ color: accentColor }}
              />
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{change.title}</h4>
                <p className="text-sm text-gray-600">{change.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
