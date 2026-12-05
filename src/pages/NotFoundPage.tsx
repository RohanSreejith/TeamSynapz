import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('404 — Route Not Found | Team Synapz');

  return (
    <PageTransition>
      <main className="flex min-h-[82vh] flex-col items-center justify-center bg-[#060608] px-6 text-center">
        <p className="font-mono text-xs tracking-[0.22em] text-[#d4c4a8] uppercase">
          ERROR // 404
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.03em] text-[#f4f4f6] sm:text-7xl">
          Signal Lost.
        </h1>
        <p className="mt-4 max-w-md text-sm text-[#9a9aa6]">
          The requested page does not exist in the Team Synapz archive.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border border-white/20 px-5 py-2.5 font-mono text-xs tracking-[0.16em] text-[#f4f4f6] uppercase transition-colors hover:border-white/50 hover:bg-white/[0.05]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Team Synapz</span>
        </Link>
      </main>
    </PageTransition>
  );
}
