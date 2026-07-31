import { Project, Blog, Product, Career, ContactMessage, JobApplication } from '@/shared/types';

const API_BASE = '/api';

// Fallback initial data in case server is connecting
const FALLBACK_PROJECTS: Project[] = [
  {
    _id: 'p1',
    title: 'FinTech AI Risk Management Platform',
    slug: 'fintech-ai-risk-management',
    category: 'AI & Machine Learning',
    client: 'Global Credit Corp',
    summary: 'Real-time transaction fraud detection and automated credit risk scoring platform using distributed ML pipelines.',
    description: 'Built a multi-region automated risk calculation engine that processes 50,000 transactions per second. Integrated with real-time fraud alerts and sub-10ms risk scoring models.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    tags: ['Python', 'TensorFlow', 'React', 'Cloudflare Workers', 'MongoDB'],
    featured: true,
  },
  {
    _id: 'p2',
    title: 'Omnichannel E-Commerce Microservices Engine',
    slug: 'omnichannel-ecommerce-microservices',
    category: 'Cloud Solutions & Software',
    client: 'Retail Max',
    summary: 'Cloud-native scalable commerce backend supporting 2M+ active catalog items and automated multi-warehouse fulfillment.',
    description: 'Migrated monolithic infrastructure into scalable Kubernetes microservices. Decreased server operational costs by 45% while boosting site checkout speed by 3x.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
    tags: ['Node.js', 'Kubernetes', 'MongoDB', 'Docker', 'Next.js'],
    featured: true,
  },
  {
    _id: 'p3',
    title: 'Telehealth Intelligent Diagnostics Portal',
    slug: 'telehealth-intelligent-diagnostics',
    category: 'Mobile & Web Apps',
    client: 'MediCare Health Network',
    summary: 'HIPAA-compliant remote patient monitoring app with AI symptom analysis and encrypted video consultations.',
    description: 'Developed an end-to-end mobile and web ecosystem connecting over 100,000 patients with medical specialists. Features automated appointment scheduling and digital prescriptions.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    tags: ['React Native', 'TypeScript', 'WebRTC', 'Node.js'],
    featured: false,
  }
];

const FALLBACK_BLOGS: Blog[] = [
  {
    _id: 'b1',
    title: 'Building Enterprise Scalable Web Applications in 2026',
    slug: 'building-enterprise-scalable-web-apps-2026',
    category: 'Architecture',
    author: 'ARSKD Tech Team',
    summary: 'Discover key architectural patterns, edge computing strategies, and database optimization techniques for enterprise platforms.',
    content: `Building modern enterprise applications requires balancing performance, security, and velocity. Edge rendering combined with resilient cloud databases ensures low-latency delivery across the globe. Key pillars include multi-region data replication, decoupled API gateways, and proactive observability.`,
    coverImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
    readTime: '6 min read',
    createdAt: new Date().toISOString(),
  },
  {
    _id: 'b2',
    title: 'How AI Automation is Revolutionizing Software Engineering',
    slug: 'how-ai-automation-revolutionizing-software-engineering',
    category: 'AI & Automation',
    author: 'Lead AI Engineer',
    summary: 'From autonomous code refactoring to predictive anomaly detection, learn how AI tools enhance developer workflows.',
    content: `Artificial intelligence has shifted from experimental pilots to core devops pipelines. Integrating intelligent error resolution and automated code reviews significantly reduces time-to-market while increasing code resilience.`,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
    readTime: '4 min read',
    createdAt: new Date().toISOString(),
  }
];

const FALLBACK_PRODUCTS: Product[] = [
  {
    _id: 'prd1',
    name: 'ARSKD CloudOps Suite',
    slug: 'arskd-cloudops-suite',
    subtitle: 'Automated Multi-Cloud Infrastructure Management',
    description: 'All-in-one DevOps automation platform for automated deployment, real-time telemetry analytics, and cloud resource cost optimization.',
    category: 'Cloud Infrastructure',
    features: ['Automated CI/CD Pipelines', 'Cost Optimization Dashboard', 'Zero-Trust Security Policies', 'Multi-Region Failover'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
    status: 'Active',
  },
  {
    _id: 'prd2',
    name: 'ARSKD DataPulse AI',
    slug: 'arskd-datapulse-ai',
    subtitle: 'Intelligent Enterprise Data Intelligence & Analytics',
    description: 'Transform unformatted enterprise logs and business metrics into real-time actionable insights with natural language query capabilities.',
    category: 'Artificial Intelligence',
    features: ['Natural Language Data Querying', 'Predictive Sales Forecasting', 'Automated Anomaly Detection', 'Custom API Integrations'],
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1000&q=80',
    status: 'Active',
  }
];

const FALLBACK_CAREERS: Career[] = [
  {
    _id: 'c1',
    title: 'Senior Full Stack Developer (React & Node.js)',
    department: 'Engineering',
    location: 'Mumbai, India / Remote',
    type: 'Full-time',
    experience: '4+ Years',
    description: 'We are seeking an experienced Full Stack Developer to lead the architecture and implementation of scalable web apps.',
    requirements: ['Strong experience with React, TypeScript, and Node.js', 'Experience with MongoDB and Cloud deployments', 'Solid understanding of REST & GraphQL APIs'],
    benefits: ['Competitive salary package', 'Flexible remote work options', 'Health insurance & wellness budget', 'Annual learning stipend'],
    active: true,
  },
  {
    _id: 'c2',
    title: 'AI / Machine Learning Engineer',
    department: 'AI Innovations',
    location: 'Remote',
    type: 'Full-time',
    experience: '3+ Years',
    description: 'Join our AI R&D team to build predictive models, NLP analytics pipelines, and LLM integrations for enterprise clients.',
    requirements: ['Proficiency in Python, PyTorch / TensorFlow', 'Hands-on experience with vector databases and LLMs', 'Solid mathematical background in ML algorithms'],
    benefits: ['Competitive compensation', 'Remote-first culture', 'Cutting-edge AI hardware & cloud access'],
    active: true,
  }
];

// Helper fetch wrapper
async function fetchJson<T>(url: string, options?: RequestInit, fallback?: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${url}`, options);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    if (fallback !== undefined) return fallback;
    throw err;
  }
}

// API functions
export const api = {
  // Projects
  getProjects: () => fetchJson<Project[]>('/projects', undefined, FALLBACK_PROJECTS),
  getProject: (slug: string) => fetchJson<Project>(`/projects/${slug}`).catch(() => FALLBACK_PROJECTS.find(p => p.slug === slug || p._id === slug) || FALLBACK_PROJECTS[0]),
  createProject: (data: Partial<Project>, key: string) => fetchJson<Project>('/projects', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  updateProject: (id: string, data: Partial<Project>, key: string) => fetchJson<Project>(`/projects/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  deleteProject: (id: string, key: string) => fetchJson<{ message: string }>(`/projects/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } }),

  // Blogs
  getBlogs: () => fetchJson<Blog[]>('/blogs', undefined, FALLBACK_BLOGS),
  getBlog: (slug: string) => fetchJson<Blog>(`/blogs/${slug}`).catch(() => FALLBACK_BLOGS.find(b => b.slug === slug || b._id === slug) || FALLBACK_BLOGS[0]),
  createBlog: (data: Partial<Blog>, key: string) => fetchJson<Blog>('/blogs', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  updateBlog: (id: string, data: Partial<Blog>, key: string) => fetchJson<Blog>(`/blogs/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  deleteBlog: (id: string, key: string) => fetchJson<{ message: string }>(`/blogs/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } }),

  // Products
  getProducts: () => fetchJson<Product[]>('/products', undefined, FALLBACK_PRODUCTS),
  createProduct: (data: Partial<Product>, key: string) => fetchJson<Product>('/products', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  updateProduct: (id: string, data: Partial<Product>, key: string) => fetchJson<Product>(`/products/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  deleteProduct: (id: string, key: string) => fetchJson<{ message: string }>(`/products/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } }),

  // Careers & Applications
  getCareers: () => fetchJson<Career[]>('/careers', undefined, FALLBACK_CAREERS),
  createCareer: (data: Partial<Career>, key: string) => fetchJson<Career>('/careers', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  updateCareer: (id: string, data: Partial<Career>, key: string) => fetchJson<Career>(`/careers/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', 'x-admin-key': key }, body: JSON.stringify(data) }),
  deleteCareer: (id: string, key: string) => fetchJson<{ message: string }>(`/careers/${id}`, { method: 'DELETE', headers: { 'x-admin-key': key } }),
  applyCareer: (data: JobApplication) => fetchJson<{ message: string }>('/careers/apply', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  getJobApplications: () => fetchJson<JobApplication[]>('/careers/applications/list', undefined, []),

  // Contact
  submitContact: (data: ContactMessage) => fetchJson<{ message: string }>('/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }),
  getContactMessages: () => fetchJson<ContactMessage[]>('/contact', undefined, []),

  // Admin Auth
  verifyAdmin: (key: string) => fetchJson<{ success: boolean; error?: string }>('/admin/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key }) }),
};
