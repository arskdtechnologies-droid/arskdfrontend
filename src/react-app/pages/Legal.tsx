import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Privacy Policy & <span className="text-gradient">Terms of Service</span>
            </h1>
            <p className="text-slate-400 text-sm">Last Updated: July 2026</p>
          </div>

          <div className="bg-slate-800/60 p-8 rounded-3xl border border-slate-700/60 space-y-6 text-sm text-slate-300 leading-relaxed shadow-xl">
            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white">1. Data Privacy Policy</h2>
              <p>
                At ARSKD Technologies, we take your data privacy and security with top priority. Any contact information or resume details submitted through our platform are strictly used for commercial project communication and candidate evaluation. We do not sell or distribute personal data to unauthorized third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white">2. Terms of Service</h2>
              <p>
                All proprietary software, logos, trademarks, and technological content on this site are protected by international intellectual property laws. Unauthorized reproduction or reverse engineering of ARSKD products is strictly prohibited.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl font-bold text-white">3. Cookie Policy</h2>
              <p>
                We use essential session tokens and analytics cookies to optimize page load speed and user interaction. By continuing to navigate our website, you consent to our standard cookie policy.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
