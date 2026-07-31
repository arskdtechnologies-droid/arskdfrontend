import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import React, { useEffect, useState } from 'react';
import { Career, JobApplication } from '@/shared/types';
import { api } from '@/react-app/lib/api';
import { MapPin, Clock, Award, CheckCircle2, ArrowRight, X, Send } from 'lucide-react';

export default function CareersPage() {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  // Application Modal state
  const [appModalCareer, setAppModalCareer] = useState<Career | null>(null);
  const [appData, setAppData] = useState<JobApplication>({
    jobTitle: '',
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    portfolioUrl: '',
    coverLetter: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [appStatus, setAppStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [appMessage, setAppMessage] = useState('');

  useEffect(() => {
    api.getCareers()
      .then(setCareers)
      .finally(() => setLoading(false));
  }, []);

  const handleOpenApplyModal = (career: Career) => {
    setAppModalCareer(career);
    setAppData({
      careerId: career._id,
      jobTitle: career.title,
      applicantName: '',
      applicantEmail: '',
      applicantPhone: '',
      portfolioUrl: '',
      coverLetter: '',
    });
    setAppStatus('idle');
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setAppStatus('idle');

    try {
      const res = await api.applyCareer(appData);
      setAppStatus('success');
      setAppMessage(res.message || 'Application submitted! Confirmation sent to HR team at arskdtechnologies@gmail.com.');
    } catch (err) {
      console.error('Application error:', err);
      setAppStatus('error');
      setAppMessage('Failed to send job application. Please email your resume directly to arskdtechnologies@gmail.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-4">
            Join Our Engineering Team
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Build the Future at <span className="text-gradient">ARSKD</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We are looking for passionate software engineers, cloud architects, and AI researchers 
            ready to build next-generation enterprise solutions.
          </p>
        </div>

        {/* Careers List */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-4">
            Open Positions ({careers.length})
          </h2>

          {loading ? (
            <div className="space-y-4 animate-pulse">
              {[1, 2].map((i) => (
                <div key={i} className="h-32 bg-slate-800/50 rounded-2xl border border-slate-700" />
              ))}
            </div>
          ) : careers.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/30 rounded-2xl border border-slate-700/60">
              <p className="text-slate-400">No active job openings at the moment. Email your resume to arskdtechnologies@gmail.com!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {careers.map((career) => (
                <div
                  key={career._id}
                  className="bg-slate-800/60 rounded-2xl p-6 md:p-8 border border-slate-700/60 hover:border-primary/50 transition-all duration-300 backdrop-blur-xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                        {career.department}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {career.type}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white">{career.title}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary" /> {career.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-accent" /> Exp: {career.experience}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {career.description}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
                    <button
                      onClick={() => setSelectedCareer(career)}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white border border-slate-700 text-sm font-semibold transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleOpenApplyModal(career)}
                      className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                    >
                      Apply Now <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* View Details Modal */}
        {selectedCareer && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 relative">
              <button
                onClick={() => setSelectedCareer(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 inline-block mb-3">
                  {selectedCareer.department} • {selectedCareer.type}
                </span>
                <h2 className="text-3xl font-bold text-white">{selectedCareer.title}</h2>
                <p className="text-sm text-slate-400 mt-1">{selectedCareer.location} • Experience: {selectedCareer.experience}</p>
              </div>

              <div className="space-y-6 text-sm text-slate-300">
                <div>
                  <h4 className="text-xs uppercase font-semibold text-slate-400 mb-2">Role Overview</h4>
                  <p className="leading-relaxed">{selectedCareer.description}</p>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-semibold text-slate-400 mb-3">Requirements</h4>
                  <ul className="space-y-2">
                    {selectedCareer.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-semibold text-slate-400 mb-3">Benefits & Perks</h4>
                  <ul className="space-y-2">
                    {selectedCareer.benefits.map((ben, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{ben}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                  <button
                    onClick={() => {
                      const c = selectedCareer;
                      setSelectedCareer(null);
                      handleOpenApplyModal(c);
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center gap-2"
                  >
                    Apply For Position <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Application Modal */}
        {appModalCareer && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 relative">
              <button
                onClick={() => setAppModalCareer(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Candidate Application</span>
                <h2 className="text-2xl font-bold text-white mt-1">Applying for: {appModalCareer.title}</h2>
              </div>

              {appStatus === 'success' ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Application Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">{appMessage}</p>
                  <button
                    onClick={() => setAppModalCareer(null)}
                    className="px-6 py-2.5 rounded-xl bg-slate-800 text-white font-semibold border border-slate-700 hover:bg-slate-700"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={appData.applicantName}
                      onChange={(e) => setAppData({ ...appData, applicantName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:border-primary"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={appData.applicantEmail}
                      onChange={(e) => setAppData({ ...appData, applicantEmail: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:border-primary"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={appData.applicantPhone}
                      onChange={(e) => setAppData({ ...appData, applicantPhone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:border-primary"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Portfolio / LinkedIn / GitHub URL</label>
                    <input
                      type="url"
                      value={appData.portfolioUrl}
                      onChange={(e) => setAppData({ ...appData, portfolioUrl: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:border-primary"
                      placeholder="https://linkedin.com/in/username"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Cover Letter / Note</label>
                    <textarea
                      rows={4}
                      value={appData.coverLetter}
                      onChange={(e) => setAppData({ ...appData, coverLetter: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white text-sm focus:outline-none focus:border-primary resize-y"
                      placeholder="Introduce yourself, key experience, and why you wish to join ARSKD..."
                    />
                  </div>

                  {appStatus === 'error' && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                      {appMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-sm shadow-lg shadow-primary/20 disabled:opacity-50"
                  >
                    {submitting ? 'Submitting Application...' : (
                      <>
                        Submit & Notify HR <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
