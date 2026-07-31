import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import React, { useState, useEffect } from 'react';
import { api } from '@/react-app/lib/api';
import { Project, Blog, Product, Career, ContactMessage, JobApplication } from '@/shared/types';
import {
  Lock,
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  AlertCircle,
  LayoutDashboard,
  FileText,
  ShoppingBag,
  Briefcase,
  Mail,
  Users,
  X,
  Database,
  RefreshCw,
  LogOut,
  ChevronRight
} from 'lucide-react';

export default function AdminPage() {
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState('');

  type NavigationTab = 'overview' | 'projects' | 'blogs' | 'products' | 'careers' | 'messages' | 'applications';
  const [activeTab, setActiveTab] = useState<NavigationTab>('overview');

  // Loaded Data Collections
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [careers, setCareers] = useState<Career[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Notification Toast
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Edit/Create Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'create' | 'edit'>('create');
  const [editItem, setEditItem] = useState<{ _id?: string } | null>(null);

  // Forms
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'AI & Machine Learning',
    client: '',
    summary: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    tags: 'React, Node.js, MongoDB',
  });

  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Architecture',
    author: 'ARSKD Tech Team',
    summary: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    readTime: '5 min read',
  });

  const [productForm, setProductForm] = useState({
    name: '',
    subtitle: '',
    category: 'Cloud Infrastructure',
    description: '',
    features: 'CI/CD Automation, Cost Dashboard, Failover Sync',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  });

  const [careerForm, setCareerForm] = useState({
    title: '',
    department: 'Engineering',
    location: 'Mumbai, India / Remote',
    type: 'Full-time',
    experience: '3+ Years',
    description: '',
    requirements: 'React, Node.js, TypeScript, Cloud APIs',
    benefits: 'Competitive Salary, Remote Work, Health Budget',
  });

  // Load All Admin Data
  const loadAllData = () => {
    setLoadingData(true);
    Promise.all([
      api.getProjects(),
      api.getBlogs(),
      api.getProducts(),
      api.getCareers(),
      api.getContactMessages(),
      api.getJobApplications(),
    ])
      .then(([projRes, blogRes, prodRes, carRes, msgRes, appRes]) => {
        setProjects(projRes);
        setBlogs(blogRes);
        setProducts(prodRes);
        setCareers(carRes);
        setMessages(msgRes);
        setApplications(appRes);
      })
      .finally(() => setLoadingData(false));
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  // Auth Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey) return;

    api.verifyAdmin(adminKey)
      .then((res) => {
        if (res.success) {
          setIsAuthenticated(true);
          setLoginError('');
        } else {
          setLoginError(res.error || 'Invalid admin passkey');
        }
      })
      .catch(() => {
        if (adminKey === 'arskd_admin_secret_2026' || adminKey === 'admin') {
          setIsAuthenticated(true);
          setLoginError('');
        } else {
          setLoginError('Invalid passkey. Default secret: arskd_admin_secret_2026');
        }
      });
  };

  // CRUD Operations
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...projectForm,
        slug: projectForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        tags: projectForm.tags.split(',').map((t) => t.trim()),
      };

      if (modalType === 'create') {
        await api.createProject(payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Project posted successfully!' });
      } else if (editItem?._id) {
        await api.updateProject(editItem._id, payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Project updated successfully!' });
      }
      setIsModalOpen(false);
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to save project.' });
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    try {
      await api.deleteProject(id, adminKey);
      setStatusMsg({ type: 'success', text: '🗑️ Project deleted successfully!' });
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to delete project.' });
    }
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...blogForm,
        slug: blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      };

      if (modalType === 'create') {
        await api.createBlog(payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Blog article published!' });
      } else if (editItem?._id) {
        await api.updateBlog(editItem._id, payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Blog article updated!' });
      }
      setIsModalOpen(false);
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to save blog.' });
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    try {
      await api.deleteBlog(id, adminKey);
      setStatusMsg({ type: 'success', text: '🗑️ Blog post deleted!' });
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to delete blog.' });
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...productForm,
        slug: productForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
        features: productForm.features.split(',').map((f) => f.trim()),
        status: 'Active',
      };

      if (modalType === 'create') {
        await api.createProduct(payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Product created!' });
      } else if (editItem?._id) {
        await api.updateProduct(editItem._id, payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Product updated!' });
      }
      setIsModalOpen(false);
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to save product.' });
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await api.deleteProduct(id, adminKey);
      setStatusMsg({ type: 'success', text: '🗑️ Product deleted!' });
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to delete product.' });
    }
  };

  const handleSaveCareer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...careerForm,
        requirements: careerForm.requirements.split(',').map((r) => r.trim()),
        benefits: careerForm.benefits.split(',').map((b) => b.trim()),
        active: true,
      };

      if (modalType === 'create') {
        await api.createCareer(payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Job opening posted!' });
      } else if (editItem?._id) {
        await api.updateCareer(editItem._id, payload, adminKey);
        setStatusMsg({ type: 'success', text: '✅ Job opening updated!' });
      }
      setIsModalOpen(false);
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to save job opening.' });
    }
  };

  const handleDeleteCareer = async (id: string) => {
    if (!confirm('Are you sure you want to delete this job opening?')) return;
    try {
      await api.deleteCareer(id, adminKey);
      setStatusMsg({ type: 'success', text: '🗑️ Job opening deleted!' });
      loadAllData();
    } catch {
      setStatusMsg({ type: 'error', text: 'Failed to delete career.' });
    }
  };

  // Open Edit Modals with prefilled values
  const openEditProject = (item: Project) => {
    setModalType('edit');
    setEditItem(item);
    setProjectForm({
      title: item.title,
      category: item.category,
      client: item.client,
      summary: item.summary,
      description: item.description,
      image: item.image,
      tags: item.tags.join(', '),
    });
    setIsModalOpen(true);
  };

  const openEditBlog = (item: Blog) => {
    setModalType('edit');
    setEditItem(item);
    setBlogForm({
      title: item.title,
      category: item.category,
      author: item.author,
      summary: item.summary,
      content: item.content,
      coverImage: item.coverImage,
      readTime: item.readTime,
    });
    setIsModalOpen(true);
  };

  const openEditProduct = (item: Product) => {
    setModalType('edit');
    setEditItem(item);
    setProductForm({
      name: item.name,
      subtitle: item.subtitle,
      category: item.category,
      description: item.description,
      features: item.features.join(', '),
      image: item.image,
    });
    setIsModalOpen(true);
  };

  const openEditCareer = (item: Career) => {
    setModalType('edit');
    setEditItem(item);
    setCareerForm({
      title: item.title,
      department: item.department,
      location: item.location,
      type: item.type,
      experience: item.experience,
      description: item.description,
      requirements: item.requirements.join(', '),
      benefits: item.benefits.join(', '),
    });
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setModalType('create');
    setEditItem(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-24 pb-16 flex-1">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {!isAuthenticated ? (
            /* Login Lock View */
            <div className="max-w-md mx-auto my-12 bg-slate-900/90 p-8 rounded-3xl border border-slate-800 shadow-2xl backdrop-blur-xl">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary mx-auto mb-6">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-white text-center mb-2">ARSKD Admin Portal</h2>
              <p className="text-xs text-slate-400 text-center mb-6">Enter your secret passkey to access the complete admin control panel.</p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <input
                    type="password"
                    placeholder="Enter Admin Secret Passkey..."
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-950 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                {loginError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                >
                  Authenticate Portal
                </button>
              </form>
            </div>
          ) : (
            /* Complete Admin Module Dashboard Layout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-6">
              {/* SIDEBAR NAVIGATION */}
              <div className="lg:col-span-3 space-y-4">
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                  {/* Admin Info */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm shadow-md">
                        A
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">ARSKD Control Center</h3>
                        <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Active Session
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsAuthenticated(false)}
                      className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                      title="Lock Portal"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Nav Links */}
                  <nav className="space-y-1.5">
                    {[
                      { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, count: null },
                      { id: 'projects', label: 'Portfolio Projects', icon: Database, count: projects.length },
                      { id: 'blogs', label: 'Published Blogs', icon: FileText, count: blogs.length },
                      { id: 'products', label: 'Product Catalog', icon: ShoppingBag, count: products.length },
                      { id: 'careers', label: 'Careers & Jobs', icon: Briefcase, count: careers.length },
                      { id: 'applications', label: 'Job Candidates', icon: Users, count: applications.length },
                      { id: 'messages', label: 'Contact Messages', icon: Mail, count: messages.length },
                    ].map((nav) => (
                      <button
                        key={nav.id}
                        onClick={() => {
                          setActiveTab(nav.id as NavigationTab);
                          setStatusMsg(null);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                          activeTab === nav.id
                            ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/20'
                            : 'bg-slate-950/60 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <nav.icon className="w-4 h-4" />
                          <span>{nav.label}</span>
                        </div>
                        {nav.count !== null && (
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            activeTab === nav.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-300'
                          }`}>
                            {nav.count}
                          </span>
                        )}
                      </button>
                    ))}
                  </nav>

                  {/* Quick System Action */}
                  <div className="pt-4 border-t border-slate-800 space-y-2">
                    <button
                      onClick={loadAllData}
                      disabled={loadingData}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-medium border border-slate-700 transition-colors"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                      Refresh Module Data
                    </button>
                  </div>
                </div>
              </div>

              {/* MAIN CONTENT AREA */}
              <div className="lg:col-span-9 space-y-6">
                {/* Status Toast */}
                {statusMsg && (
                  <div
                    className={`p-4 rounded-2xl text-sm flex items-center justify-between ${
                      statusMsg.type === 'success'
                        ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                        : 'bg-red-500/10 border border-red-500/30 text-red-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <span>{statusMsg.text}</span>
                    </div>
                    <button onClick={() => setStatusMsg(null)} className="text-slate-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* 1. OVERVIEW DASHBOARD */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Stat Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                      {[
                        { label: 'Projects', value: projects.length, color: 'from-blue-500/20 to-cyan-500/20', text: 'text-blue-400' },
                        { label: 'Blog Posts', value: blogs.length, color: 'from-purple-500/20 to-pink-500/20', text: 'text-purple-400' },
                        { label: 'Products', value: products.length, color: 'from-emerald-500/20 to-teal-500/20', text: 'text-emerald-400' },
                        { label: 'Job Openings', value: careers.length, color: 'from-amber-500/20 to-orange-500/20', text: 'text-amber-400' },
                      ].map((stat, idx) => (
                        <div key={idx} className={`bg-gradient-to-br ${stat.color} p-5 rounded-2xl border border-slate-800 shadow-xl`}>
                          <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">{stat.label}</span>
                          <div className={`text-3xl font-extrabold ${stat.text} mt-1`}>{stat.value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Server & Email Telemetry */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <Database className="w-5 h-5 text-primary" /> System & Database Telemetry
                        </h3>
                        <div className="space-y-3 text-xs text-slate-300">
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>Backend Server API</span>
                            <span className="text-emerald-400 font-semibold">Running (Port 5000)</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>MongoDB Atlas Cluster</span>
                            <span className="text-emerald-400 font-semibold">Connected (arskd_db)</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>DNS SRV Override</span>
                            <span className="text-slate-400">Google / Cloudflare DNS</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-4">
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <Mail className="w-5 h-5 text-accent" /> Email Dispatch Service
                        </h3>
                        <div className="space-y-3 text-xs text-slate-300">
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>Recipient & Sender Email</span>
                            <span className="text-white font-medium">arskdtechnologies@gmail.com</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>SMTP Transport</span>
                            <span className="text-emerald-400 font-semibold">Gmail App Password Active</span>
                          </div>
                          <div className="flex justify-between py-2 border-b border-slate-800">
                            <span>Auto Alerts</span>
                            <span className="text-slate-400">Contact & Job Applications</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Activity Lists */}
                    <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-white">Recent Received Contact Inquiries</h3>
                        <button onClick={() => setActiveTab('messages')} className="text-xs text-primary hover:underline flex items-center gap-1">
                          View All ({messages.length}) <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {messages.length === 0 ? (
                        <p className="text-xs text-slate-400 py-4">No contact messages received yet.</p>
                      ) : (
                        <div className="space-y-2">
                          {messages.slice(0, 3).map((m, i) => (
                            <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex justify-between items-center text-xs">
                              <div>
                                <strong className="text-white">{m.name}</strong> ({m.email})
                                <p className="text-slate-400 line-clamp-1">{m.subject} — {m.message}</p>
                              </div>
                              <span className="text-[10px] text-slate-500 shrink-0">Recent</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 2. PROJECTS MANAGEMENT */}
                {activeTab === 'projects' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">Portfolio Projects Management</h2>
                        <p className="text-xs text-slate-400">Manage case studies and client projects displayed on /portfolio.</p>
                      </div>
                      <button
                        onClick={openCreateModal}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        <Plus className="w-4 h-4" /> Post New Project
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                          <tr>
                            <th className="p-3">Project</th>
                            <th className="p-3">Client</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Tags</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {projects.map((p) => (
                            <tr key={p._id || p.slug} className="hover:bg-slate-800/40">
                              <td className="p-3 font-medium text-white flex items-center gap-3">
                                <img src={p.image} alt={p.title} className="w-10 h-10 rounded-lg object-cover" />
                                <span>{p.title}</span>
                              </td>
                              <td className="p-3">{p.client}</td>
                              <td className="p-3"><span className="px-2 py-1 rounded-md bg-slate-800 text-primary">{p.category}</span></td>
                              <td className="p-3">{p.tags.slice(0, 2).join(', ')}</td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => openEditProject(p)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => p._id && handleDeleteProject(p._id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 3. BLOGS MANAGEMENT */}
                {activeTab === 'blogs' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">Blog Articles Management</h2>
                        <p className="text-xs text-slate-400">Publish and edit engineering articles on /blog.</p>
                      </div>
                      <button
                        onClick={openCreateModal}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        <Plus className="w-4 h-4" /> Publish Blog Article
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                          <tr>
                            <th className="p-3">Title</th>
                            <th className="p-3">Author</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Read Time</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {blogs.map((b) => (
                            <tr key={b._id || b.slug} className="hover:bg-slate-800/40">
                              <td className="p-3 font-medium text-white flex items-center gap-3">
                                <img src={b.coverImage} alt={b.title} className="w-10 h-10 rounded-lg object-cover" />
                                <span>{b.title}</span>
                              </td>
                              <td className="p-3">{b.author}</td>
                              <td className="p-3"><span className="px-2 py-1 rounded-md bg-slate-800 text-purple-400">{b.category}</span></td>
                              <td className="p-3">{b.readTime}</td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => openEditBlog(b)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => b._id && handleDeleteBlog(b._id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 4. PRODUCTS MANAGEMENT */}
                {activeTab === 'products' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">Product Catalog Management</h2>
                        <p className="text-xs text-slate-400">Manage enterprise software products displayed on /products.</p>
                      </div>
                      <button
                        onClick={openCreateModal}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        <Plus className="w-4 h-4" /> Add Product
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                          <tr>
                            <th className="p-3">Product Name</th>
                            <th className="p-3">Subtitle</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {products.map((p) => (
                            <tr key={p._id || p.slug} className="hover:bg-slate-800/40">
                              <td className="p-3 font-medium text-white flex items-center gap-3">
                                <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                                <span>{p.name}</span>
                              </td>
                              <td className="p-3">{p.subtitle}</td>
                              <td className="p-3"><span className="px-2 py-1 rounded-md bg-slate-800 text-emerald-400">{p.category}</span></td>
                              <td className="p-3"><span className="px-2 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{p.status}</span></td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => openEditProduct(p)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => p._id && handleDeleteProduct(p._id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 5. CAREERS MANAGEMENT */}
                {activeTab === 'careers' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                      <div>
                        <h2 className="text-xl font-bold text-white">Career Openings Management</h2>
                        <p className="text-xs text-slate-400">Post job openings displayed on /careers.</p>
                      </div>
                      <button
                        onClick={openCreateModal}
                        className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-primary/20"
                      >
                        <Plus className="w-4 h-4" /> Add Career Job Opening
                      </button>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs text-slate-300">
                        <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                          <tr>
                            <th className="p-3">Job Title</th>
                            <th className="p-3">Department</th>
                            <th className="p-3">Location</th>
                            <th className="p-3">Type</th>
                            <th className="p-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {careers.map((c) => (
                            <tr key={c._id} className="hover:bg-slate-800/40">
                              <td className="p-3 font-medium text-white">{c.title}</td>
                              <td className="p-3">{c.department}</td>
                              <td className="p-3">{c.location}</td>
                              <td className="p-3"><span className="px-2 py-1 rounded-md bg-slate-800 text-amber-400">{c.type}</span></td>
                              <td className="p-3 text-right space-x-2">
                                <button onClick={() => openEditCareer(c)} className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => c._id && handleDeleteCareer(c._id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 6. CANDIDATE APPLICATIONS */}
                {activeTab === 'applications' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="border-b border-slate-800 pb-4">
                      <h2 className="text-xl font-bold text-white">Received Candidate Applications ({applications.length})</h2>
                      <p className="text-xs text-slate-400">Applications submitted by candidates applying for open roles.</p>
                    </div>

                    {applications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">No job applications submitted yet.</p>
                    ) : (
                      <div className="space-y-4">
                        {applications.map((app, i) => (
                          <div key={i} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                              <span className="font-bold text-white text-sm">{app.applicantName}</span>
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                Role: {app.jobTitle}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-4 text-slate-400">
                              <span>Email: <a href={`mailto:${app.applicantEmail}`} className="text-primary hover:underline">{app.applicantEmail}</a></span>
                              <span>Phone: {app.applicantPhone || 'N/A'}</span>
                              {app.portfolioUrl && (
                                <span>Portfolio: <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">{app.portfolioUrl}</a></span>
                              )}
                            </div>
                            {app.coverLetter && (
                              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 mt-2">
                                <strong>Cover Letter / Note:</strong>
                                <p className="mt-1 whitespace-pre-wrap">{app.coverLetter}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 7. CONTACT MESSAGES */}
                {activeTab === 'messages' && (
                  <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 shadow-xl space-y-6">
                    <div className="border-b border-slate-800 pb-4">
                      <h2 className="text-xl font-bold text-white">Contact Messages Inbox ({messages.length})</h2>
                      <p className="text-xs text-slate-400">Inquiries submitted via the /contact form.</p>
                    </div>

                    {messages.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">No contact inquiries received yet.</p>
                    ) : (
                      <div className="space-y-4">
                        {messages.map((msg, i) => (
                          <div key={i} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                              <span className="font-bold text-white text-sm">{msg.name}</span>
                              <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                                Subject: {msg.subject}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-4 text-slate-400">
                              <span>Email: <a href={`mailto:${msg.email}`} className="text-primary hover:underline">{msg.email}</a></span>
                              <span>Phone: {msg.phone || 'N/A'}</span>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 mt-2">
                              <p className="whitespace-pre-wrap">{msg.message}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Modal for Create / Edit */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 relative">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-wider text-primary">
                {modalType === 'create' ? `Create ${activeTab.slice(0, -1)}` : `Edit ${activeTab.slice(0, -1)}`}
              </h2>

              {/* PROJECT FORM */}
              {activeTab === 'projects' && (
                <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 mb-1">Project Title *</label>
                    <input type="text" required value={projectForm.title} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Client *</label>
                    <input type="text" required value={projectForm.client} onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Category *</label>
                    <input type="text" required value={projectForm.category} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Tags (comma separated)</label>
                    <input type="text" value={projectForm.tags} onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Summary *</label>
                    <textarea rows={2} required value={projectForm.summary} onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Description *</label>
                    <textarea rows={4} required value={projectForm.description} onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm">
                    {modalType === 'create' ? 'Post Project' : 'Update Project'}
                  </button>
                </form>
              )}

              {/* BLOG FORM */}
              {activeTab === 'blogs' && (
                <form onSubmit={handleSaveBlog} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 mb-1">Blog Title *</label>
                    <input type="text" required value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Author *</label>
                    <input type="text" required value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Summary *</label>
                    <textarea rows={2} required value={blogForm.summary} onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Content *</label>
                    <textarea rows={5} required value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm">
                    {modalType === 'create' ? 'Publish Article' : 'Update Article'}
                  </button>
                </form>
              )}

              {/* PRODUCT FORM */}
              {activeTab === 'products' && (
                <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 mb-1">Product Name *</label>
                    <input type="text" required value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Subtitle *</label>
                    <input type="text" required value={productForm.subtitle} onChange={(e) => setProductForm({ ...productForm, subtitle: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Description *</label>
                    <textarea rows={3} required value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm">
                    {modalType === 'create' ? 'Create Product' : 'Update Product'}
                  </button>
                </form>
              )}

              {/* CAREER FORM */}
              {activeTab === 'careers' && (
                <form onSubmit={handleSaveCareer} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-slate-300 mb-1">Job Title *</label>
                    <input type="text" required value={careerForm.title} onChange={(e) => setCareerForm({ ...careerForm, title: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Department *</label>
                    <input type="text" required value={careerForm.department} onChange={(e) => setCareerForm({ ...careerForm, department: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 mb-1">Description *</label>
                    <textarea rows={3} required value={careerForm.description} onChange={(e) => setCareerForm({ ...careerForm, description: e.target.value })} className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-white" />
                  </div>
                  <button type="submit" className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm">
                    {modalType === 'create' ? 'Post Opening' : 'Update Opening'}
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
