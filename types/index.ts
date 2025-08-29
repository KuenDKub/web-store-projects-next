export interface Project {
  id: string;
  title: string;
  slug: string;
  price: number;
  description: string;
  features: string[];
  tags: string[];
  thumbnail: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  projectId?: string;
}
