import Link from 'next/link';
import { Home, AlertCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-100 text-red-600 mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Page non trouvée
        </h1>

        <p className="text-gray-600 mb-8 max-w-md">
          L'espace client que vous recherchez n'existe pas ou n'est plus disponible.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors"
        >
          <Home className="w-5 h-5" />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}
