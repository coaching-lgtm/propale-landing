'use client';

import { BarChart3, Clock } from 'lucide-react';

interface TrackingPlaceholderProps {
  accentColor?: string;
}

export default function TrackingPlaceholder({ accentColor = '#3b82f6' }: TrackingPlaceholderProps) {
  return (
    <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50/50">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white"
        style={{ backgroundColor: accentColor, opacity: 0.7 }}
      >
        <BarChart3 className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-semibold text-gray-700 mb-2">
        Tableaux de suivi
      </h3>

      <p className="text-gray-500 mb-4 max-w-md mx-auto">
        Cette section sera activée au démarrage de l'accompagnement.
        Vous y retrouverez les KPIs, le suivi des sessions et les progrès de l'équipe.
      </p>

      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-600">
        <Clock className="w-4 h-4" />
        Bientôt disponible
      </div>
    </div>
  );
}
