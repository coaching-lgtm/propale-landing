import Link from 'next/link';
import { getAllClientSlugs, getClientConfig } from '@/lib/clients';
import { ArrowRight, Users } from 'lucide-react';

export default function HomePage() {
  const slugs = getAllClientSlugs();
  const clients = slugs
    .map((slug) => getClientConfig(slug))
    .filter((config) => config !== null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-4xl mx-auto px-4 py-20">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white mb-6">
            <Users className="w-8 h-8" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Philippe Gillotin Coaching
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Sélectionnez un espace client pour accéder à la proposition et aux ressources de l'accompagnement.
          </p>
        </div>

        {/* Client list */}
        {clients.length > 0 ? (
          <div className="space-y-4">
            {clients.map((client) => (
              <Link
                key={client!.slug}
                href={`/${client!.slug}`}
                className="block group"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                        style={{ backgroundColor: client!.colors.primary }}
                      >
                        {client!.clientName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {client!.clientName}
                        </h2>
                        <p className="text-sm text-gray-500">
                          Rencontre du {client!.meetingDate}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
            <p className="text-gray-500">Aucun client configuré pour le moment.</p>
            <p className="text-sm text-gray-400 mt-2">
              Ajoutez des fichiers JSON dans <code className="bg-gray-100 px-2 py-1 rounded">src/data/clients/</code>
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Philippe Gillotin Coaching. Tous droits réservés.</p>
        </footer>
      </div>
    </div>
  );
}
