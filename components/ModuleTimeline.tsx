'use client';

import { useState } from 'react';
import { Session, IndividualSession } from '@/types';
import { ChevronDown, Users, User, CheckCircle2 } from 'lucide-react';

interface ModuleTimelineProps {
  sessions: Session[];
  individualSessions: IndividualSession[];
  accentColor?: string;
}

export default function ModuleTimeline({
  sessions,
  individualSessions,
  accentColor = '#3b82f6'
}: ModuleTimelineProps) {
  const [expandedSession, setExpandedSession] = useState<number | null>(null);

  const toggleSession = (index: number) => {
    setExpandedSession(expandedSession === index ? null : index);
  };

  // Intercaler les sessions collectives et individuelles
  const timeline: Array<{ type: 'collective' | 'individual'; data: Session | IndividualSession; index: number }> = [];

  sessions.forEach((session, i) => {
    timeline.push({ type: 'collective', data: session, index: i });
    const individualSession = individualSessions.find(ind => ind.number === i + 1);
    if (individualSession) {
      timeline.push({ type: 'individual', data: individualSession, index: i });
    }
  });

  return (
    <div className="space-y-4">
      {timeline.map((item, idx) => {
        if (item.type === 'collective') {
          const session = item.data as Session;
          const isExpanded = expandedSession === item.index;

          return (
            <div
              key={`session-${session.number}`}
              className="relative border border-gray-200 rounded-xl overflow-hidden bg-white"
            >
              {/* Header */}
              <button
                onClick={() => toggleSession(item.index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                      Session {session.number}
                    </p>
                    <h3 className="font-semibold text-gray-900">{session.title}</h3>
                  </div>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Content */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 pb-5 space-y-4">
                  {/* Objectifs */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Objectifs</h4>
                    <ul className="space-y-1">
                      {session.objectives.map((obj, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accentColor }} />
                          {obj}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contenu */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Contenu (3h en présentiel)</h4>
                    <div className="space-y-2">
                      {session.content.map((item, i) => (
                        <div key={i} className="bg-gray-50 rounded-lg p-3">
                          <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                          <p className="text-gray-600 text-sm">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Livrables */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Livrables</h4>
                    <ul className="space-y-1">
                      {session.deliverables.map((del, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        } else {
          const individual = item.data as IndividualSession;
          return (
            <div
              key={`individual-${individual.number}`}
              className="relative ml-8 border border-dashed border-gray-300 rounded-xl p-4 bg-gray-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white border border-gray-200">
                  <User className="w-4 h-4 text-gray-500" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    Échange individuel {individual.number} • {individual.timing}
                  </p>
                  <p className="text-sm text-gray-700">{individual.objectives}</p>
                </div>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
}
