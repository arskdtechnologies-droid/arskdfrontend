import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import { ArrowLeft, Compass } from 'lucide-react';
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-32 pb-20 flex-1 flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-4 space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/30 text-primary flex items-center justify-center mx-auto shadow-2xl animate-pulse">
            <Compass className="w-10 h-10" />
          </div>

          <h1 className="text-6xl font-extrabold text-white tracking-tight">404</h1>
          <h2 className="text-2xl font-bold text-slate-200">Page Not Found</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            The page or dynamic resource you are looking for might have been moved, renamed, or does not exist.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Homepage
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
