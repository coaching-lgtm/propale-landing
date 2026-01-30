'use client';

import { MethodsSection as MethodsSectionType } from '@/types';
import { Wrench, FileCheck, BarChart3 } from 'lucide-react';

interface MethodsSectionProps {
  methods: MethodsSectionType;
  accentColor?: string;
}

export default function MethodsSection({ methods, accentColor = '#FAD728' }: MethodsSectionProps) {
  return (
    <div className="space-y-6">
      {/* Méthodes utilisées */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <Wrench className="w-5 h-5" style={{ color: accentColor }} />
          <h3 className="font-semibold text-gray-900">Méthodes utilisées</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {methods.methodsList.map((method, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-sm font-medium border-2"
              style={{
                borderColor: accentColor,
                color: '#1B2145'
              }}
            >
              {method}
            </span>
          ))}
        </div>
      </div>

      {/* Supports fournis */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <FileCheck className="w-5 h-5" style={{ color: accentColor }} />
          <h3 className="font-semibold text-gray-900">Supports fournis</h3>
        </div>
        <ul className="space-y-2">
          {methods.deliverables.map((deliverable, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-700">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: accentColor }}
              />
              {deliverable}
            </li>
          ))}
        </ul>
      </div>

      {/* KPIs suivis */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-5 h-5" style={{ color: accentColor }} />
          <h3 className="font-semibold text-gray-900">KPIs suivis</h3>
        </div>
        <ul className="space-y-2">
          {methods.kpisTracked.map((kpi, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-700">
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: accentColor }}
              />
              {kpi}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
