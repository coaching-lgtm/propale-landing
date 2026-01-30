'use client';

interface KPICardProps {
  company: string;
  emoji: string;
  metric: string;
  value: string;
  description: string;
  accentColor?: string;
}

export default function KPICard({
  company,
  emoji,
  metric,
  value,
  description,
  accentColor = '#3b82f6'
}: KPICardProps) {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{emoji}</span>
        <span className="font-bold text-gray-900">{company}</span>
      </div>

      <p className="text-sm text-gray-600 mb-2">{metric}</p>

      <p
        className="text-2xl font-bold mb-2"
        style={{ color: accentColor }}
      >
        {value}
      </p>

      <p className="text-sm text-gray-500">{description}</p>
    </div>
  );
}
