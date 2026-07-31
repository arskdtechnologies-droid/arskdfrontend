import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import { useEffect, useState } from 'react';
import { Product } from '@/shared/types';
import { api } from '@/react-app/lib/api';
import { Box, Check, ArrowRight, Shield, Sparkles } from 'lucide-react';
import { Link } from 'react-router';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getProducts()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            Proprietary Enterprise Software
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            ARSKD <span className="text-gradient">Product Ecosystem</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Ready-to-deploy enterprise platforms engineered for maximum scalability, security, 
            and immediate integration into your cloud architecture.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
              {[1, 2].map((i) => (
                <div key={i} className="h-80 bg-slate-800/50 rounded-2xl border border-slate-700" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {products.map((prod) => (
                <div
                  key={prod._id || prod.slug}
                  className="bg-slate-800/60 rounded-3xl p-8 border border-slate-700/60 hover:border-primary/50 transition-all duration-300 backdrop-blur-xl shadow-2xl flex flex-col justify-between relative overflow-hidden group"
                >
                  <div className="absolute -top-24 -right-24 w-60 h-60 bg-gradient-to-br from-primary/20 via-accent/20 to-transparent rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform" />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                          <Box className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-primary uppercase tracking-wider">{prod.category}</span>
                          <h2 className="text-2xl font-bold text-white">{prod.name}</h2>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        {prod.status || 'Active'}
                      </span>
                    </div>

                    <h3 className="text-lg font-medium text-slate-200 mb-3">{prod.subtitle}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-6">{prod.description}</p>

                    <div className="bg-slate-900/60 rounded-2xl p-5 border border-slate-700/40 mb-8">
                      <span className="text-xs uppercase font-semibold text-slate-400 block mb-3">Included Platform Features:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {prod.features.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/60">
                    <span className="text-xs text-slate-400 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-primary" /> Enterprise License Ready
                    </span>
                    <Link
                      to="/contact"
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                      Request Demo & Pricing
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
