'use client';

import { InvestmentSection } from '@/types';
import { Package, Users, Eye, Clock, CheckCircle2 } from 'lucide-react';

interface PricingBlockProps {
  investment: InvestmentSection;
  accentColor?: string;
  primaryColor?: string;
}

const iconMap: { [key: string]: React.ReactNode } = {
  'users': <Users className="w-5 h-5" />,
  'package': <Package className="w-5 h-5" />,
  'eye': <Eye className="w-5 h-5" />,
  'clock': <Clock className="w-5 h-5" />,
};

export default function PricingBlock({ investment, accentColor = '#FAD728', primaryColor = '#1B2145' }: PricingBlockProps) {
  return (
    <div className="space-y-6">
      {/* Ce que comprend l'accompagnement */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ce que comprend l'accompagnement</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {investment.includes.map((item, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl p-4 border border-gray-100"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: accentColor }}
              >
                <span style={{ color: primaryColor }}>
                  {iconMap[item.icon] || <Package className="w-5 h-5" />}
                </span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Référence tarifaire */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
        <p className="text-sm font-medium text-gray-900 mb-2">{investment.reference}</p>
        <p className="text-sm text-gray-700 mb-4">{investment.calculation}</p>
        <div className="space-y-2">
          {investment.extras.map((extra, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
              <p className="text-sm text-gray-600">{extra}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div
        className="rounded-2xl p-6 text-center"
        style={{ backgroundColor: primaryColor }}
      >
        <p className="text-sm uppercase tracking-wide mb-2" style={{ color: accentColor }}>
          Forfait global proposé
        </p>
        <p className="text-4xl sm:text-5xl font-bold text-white">{investment.total}</p>
        <p className="text-sm mt-2" style={{ color: accentColor }}>
          {investment.totalUnit || 'HT'}
        </p>
      </div>

      {/* Note devis */}
      <p className="text-center text-sm text-gray-600 font-medium">
        {investment.devisNote}
      </p>
    </div>
  );
}
