'use client';

import { ResourcesSection } from '@/types';
import { Globe, Youtube, FileText } from 'lucide-react';

interface ResourceLinksProps {
  resources: ResourcesSection;
  accentColor?: string;
}

export default function ResourceLinks({ resources, accentColor = '#3b82f6' }: ResourceLinksProps) {
  return (
    <div className="space-y-6">
      {/* Liens externes */}
      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href={resources.website.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
        >
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform"
            style={{ backgroundColor: accentColor }}
          >
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">{resources.website.label}</p>
            <p className="text-sm text-gray-500">Découvrir mon approche</p>
          </div>
        </a>

        <a
          href={resources.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all"
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-red-500 text-white group-hover:scale-110 transition-transform">
            <Youtube className="w-6 h-6" />
          </div>
          <div>
            <p className="font-semibold text-gray-900">{resources.youtube.label}</p>
            <p className="text-sm text-gray-500">Contenu vidéo gratuit</p>
          </div>
        </a>
      </div>

      {/* Info Notion */}
      <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-900 text-white flex-shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-2">Cet espace sera votre tableau de bord central</p>
            <ul className="space-y-2">
              {resources.notionInfo.map((info, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: accentColor }}
                  />
                  {info}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
