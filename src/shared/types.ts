export interface Project {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  client: string;
  summary: string;
  description: string;
  image: string;
  tags: string[];
  featured?: boolean;
  createdAt?: string;
}

export interface Blog {
  _id?: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  summary: string;
  content: string;
  coverImage: string;
  readTime: string;
  createdAt?: string;
}

export interface Product {
  _id?: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  category: string;
  features: string[];
  image: string;
  status: string;
  createdAt?: string;
}

export interface Career {
  _id?: string;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  description: string;
  requirements: string[];
  benefits: string[];
  active?: boolean;
  createdAt?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface JobApplication {
  careerId?: string;
  jobTitle: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone?: string;
  portfolioUrl?: string;
  coverLetter?: string;
}
