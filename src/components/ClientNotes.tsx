'use client';

import { useState, useEffect, useCallback } from 'react';
import { MessageSquare, Check, Loader2 } from 'lucide-react';

interface ClientNotesProps {
  clientSlug: string;
  accentColor?: string;
}

export default function ClientNotes({ clientSlug, accentColor = '#3b82f6' }: ClientNotesProps) {
  const [notes, setNotes] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Charger les notes depuis localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`client-notes-${clientSlug}`);
    if (saved) {
      setNotes(saved);
    }
  }, [clientSlug]);

  // Debounce pour la sauvegarde
  const saveNotes = useCallback((value: string) => {
    setSaveStatus('saving');
    localStorage.setItem(`client-notes-${clientSlug}`, value);
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 500);
  }, [clientSlug]);

  // Gestion du changement avec debounce
  useEffect(() => {
    if (notes === '') return;

    const timeoutId = setTimeout(() => {
      saveNotes(notes);
    }, 1000);

    return () => clearTimeout(timeoutId);
  }, [notes, saveNotes]);

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
      <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
            style={{ backgroundColor: accentColor }}
          >
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Vos notes & questions</h2>
            <p className="text-sm text-gray-500">Notez vos réflexions, questions ou points à discuter</p>
          </div>
        </div>

        {/* Indicateur de sauvegarde */}
        <div className="flex items-center gap-2 text-sm">
          {saveStatus === 'saving' && (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
              <span className="text-gray-400">Enregistrement...</span>
            </>
          )}
          {saveStatus === 'saved' && (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-500">Enregistré</span>
            </>
          )}
        </div>
      </div>

      <div className="p-4">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Écrivez ici vos questions, remarques ou points à clarifier..."
          className="w-full h-48 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:border-transparent transition-shadow"
          style={{
            // @ts-ignore
            '--tw-ring-color': accentColor
          } as React.CSSProperties}
        />
        <p className="mt-2 text-xs text-gray-400">
          Vos notes sont sauvegardées automatiquement dans votre navigateur.
        </p>
      </div>
    </div>
  );
}
