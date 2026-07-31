import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import { useEffect, useState } from 'react';
import { Blog } from '@/shared/types';
import { api } from '@/react-app/lib/api';
import { Search, Clock, User, Calendar, X, BookOpen, Share2 } from 'lucide-react';

export default function BlogPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Blog | null>(null);

  useEffect(() => {
    api.getBlogs()
      .then(setBlogs)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(blogs.map((b) => b.category)))];

  const filteredBlogs = blogs.filter((b) => {
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20 mb-4">
            Insights & Engineering Knowledge
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            The ARSKD <span className="text-gradient">Tech Blog</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            In-depth engineering articles, AI research updates, cloud architecture blueprints, 
            and modern digital transformation insights.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-800/60 p-4 rounded-2xl border border-slate-700/60 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20'
                      : 'bg-slate-900/60 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Blogs Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-80 bg-slate-800/50 rounded-2xl border border-slate-700" />
              ))}
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/30 rounded-2xl border border-slate-700/60">
              <p className="text-slate-400">No articles found matching your search filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <div
                  key={blog._id || blog.slug}
                  onClick={() => setSelectedArticle(blog)}
                  className="bg-slate-800/60 rounded-2xl border border-slate-700/60 overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1.5 shadow-xl cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-slate-900/90 text-accent border border-accent/30 backdrop-blur-md">
                        {blog.category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-primary" /> {blog.author}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-400" /> {blog.readTime}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors leading-snug">
                        {blog.title}
                      </h3>

                      <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed mb-4">
                        {blog.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0 border-t border-slate-700/40 pt-4 flex items-center justify-between">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> Published recently
                    </span>
                    <span className="text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      Read Article <BookOpen className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Article Modal */}
        {selectedArticle && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-video">
                <img src={selectedArticle.coverImage} alt={selectedArticle.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-white mb-2 inline-block">
                    {selectedArticle.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">{selectedArticle.title}</h2>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1 text-white font-medium">
                      <User className="w-4 h-4 text-primary" /> {selectedArticle.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-emerald-400" /> {selectedArticle.readTime}
                    </span>
                  </div>
                  <button
                    onClick={() => navigator.clipboard.writeText(window.location.href)}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                  >
                    <Share2 className="w-4 h-4" /> Share
                  </button>
                </div>

                <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed space-y-4">
                  <p className="text-lg font-medium text-slate-200">{selectedArticle.summary}</p>
                  <div className="whitespace-pre-wrap">{selectedArticle.content}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
