
import React from 'react';
import { 
  Search, 
  Megaphone, 
  FileEdit, 
  Globe, 
  Users, 
  Palette, 
  Cpu, 
  MessageSquare,
  Award,
  BookOpen,
  Trophy
} from 'lucide-react';
import { Service, Skill, Experience, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'seo',
    title: 'SEO Services',
    description: 'Data-driven On-page, Off-page, and Technical SEO to skyrocket your organic rankings and traffic.',
    icon: <Search className="w-6 h-6" />,
    ctaText: 'Get Free Audit'
  },
  {
    id: 'training',
    title: 'Digital Marketing Training',
    description: 'Practical, job-oriented training for students and professionals. Over 400+ students trained successfully.',
    icon: <Users className="w-6 h-6" />,
    ctaText: 'Join Program'
  },
  {
    id: 'ads',
    title: 'Meta & Google Ads',
    description: 'High-converting ad campaigns designed to maximize ROI and generate quality leads for your business.',
    icon: <Megaphone className="w-6 h-6" />,
    ctaText: 'Scale Your Business'
  },
  {
    id: 'wordpress',
    title: 'WordPress Development',
    description: 'Custom, SEO-friendly, and fast-loading WordPress websites built for conversion and branding.',
    icon: <Globe className="w-6 h-6" />,
    ctaText: 'Start Building'
  },
  {
    id: 'smm',
    title: 'Social Media Marketing',
    description: 'Strategic management of your brand presence across social platforms to engage and grow your community.',
    icon: <MessageSquare className="w-6 h-6" />,
    ctaText: 'Manage My Brand'
  },
  {
    id: 'ai-marketing',
    title: 'AI-Powered Solutions',
    description: 'Leveraging Generative AI for content creation, marketing automation, and advanced data analysis.',
    icon: <Cpu className="w-6 h-6" />,
    ctaText: 'Explore AI'
  }
];

export const SKILLS: Skill[] = [
  { name: 'Search Engine Optimization (SEO)', percentage: 95, icon: <Search className="w-5 h-5" /> },
  { name: 'Meta Ads & Google Ads', percentage: 90, icon: <Megaphone className="w-5 h-5" /> },
  { name: 'Generative AI for Marketing', percentage: 88, icon: <Cpu className="w-5 h-5" /> },
  { name: 'WordPress Website Development', percentage: 85, icon: <Globe className="w-5 h-5" /> },
  { name: 'Content Writing & Blogging', percentage: 92, icon: <FileEdit className="w-5 h-5" /> },
  { name: 'Teaching & Training', percentage: 98, icon: <BookOpen className="w-5 h-5" /> },
  { name: 'Graphic Designing', percentage: 80, icon: <Palette className="w-5 h-5" /> },
  { name: 'Social Media Management', percentage: 88, icon: <Users className="w-5 h-5" /> }
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Digital Marketing Trainer',
    company: 'MedhiQ',
    period: 'March 2025 – Present',
    description: [
      'Leading SEO & Meta Ads training modules as an expert Digital Marketing Trainer.',
      'Trained 400+ students in one year with a focus on practical, job-oriented learning.',
      'Developing curriculum for advanced digital marketing and AI strategies.'
    ]
  },
  {
    role: 'SEO & SMM Freelancer',
    company: 'Hardik Hospitality',
    period: 'August 2025 – Present',
    description: [
      'Managing complete SEO and Social Media strategy for hospitality clients as a dedicated SEO Freelancer.',
      'Improving organic rankings for competitive local keywords in the hospitality sector.',
      'Consistently delivering high-quality leads for hotel bookings through data-driven SMM.'
    ]
  },
  {
    role: 'Digital Marketing Executive',
    company: 'Asistaa Intellitech',
    period: 'June 2025 – September 2025',
    description: [
      'Handled multi-client portfolios in an agency environment, focusing on growth-driven campaigns.',
      'Executed successful on-page and off-page SEO campaigns for diverse industry niches.',
      'Assisted in Meta Ads strategy and execution to improve client ROI.'
    ]
  },
  {
    role: 'SEO Executive',
    company: 'Kasper Infotech',
    period: 'February 2024 – October 2024',
    description: [
      'Conducted in-depth keyword research and SEO audits for national and international clients.',
      'Implemented on-page optimizations that led to significant SERP improvements.',
      'Built high-authority backlinks as part of a comprehensive SEO Expert in India strategy.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Hospitality SEO Case Study',
    category: 'SEO & Lead Gen',
    description: 'Boosted organic traffic by 150% for a luxury hotel chain using local SEO strategies.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    metric: '150% Traffic Growth'
  },
  {
    title: 'Student Career Success',
    category: 'Training',
    description: 'Mentored over 400 students, with 85% placement rate in top digital agencies.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    metric: '400+ Students Mentored'
  },
  {
    title: 'E-commerce Ads ROI',
    category: 'Meta Ads',
    description: 'Generated 4.5x ROAS for a niche retail brand through targeted social media campaigns.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    metric: '4.5x ROAS'
  },
  {
    title: 'Organic Ranking Recovery',
    category: 'Technical SEO',
    description: 'Recovered a blog from Google penalty and achieved top 3 rankings for core keywords.',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda536ad0a?auto=format&fit=crop&q=80&w=800',
    metric: '#1 Rankings Achieved'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Suresh Kumar',
    role: 'Student at MedhiQ',
    text: "Raja sir's training is incredibly practical. I learned more in 3 months than I did in a year of self-study. I'm now working as an SEO executive!",
    avatar: 'https://i.pravatar.cc/150?u=suresh'
  },
  {
    name: 'Anjali Sharma',
    role: 'Founder, Hardik Hospitality',
    text: 'Raja transformed our online presence. Our direct bookings increased significantly within 4 months of him handling our SEO.',
    avatar: 'https://i.pravatar.cc/150?u=anjali'
  },
  {
    name: 'David Wilson',
    role: 'Marketing Head, Kasper Infotech',
    text: 'A highly dedicated SEO professional. His understanding of technical SEO and search algorithms is top-notch.',
    avatar: 'https://i.pravatar.cc/150?u=david'
  }
];

export const CERTIFICATIONS = [
  { name: 'Google Certified Educator', icon: <Award className="text-blue-500 w-5 h-5" /> },
  { name: 'HubSpot Certified Content Marketer', icon: <BookOpen className="text-orange-500 w-5 h-5" /> },
  { name: 'Winner – Semrush Marketing Trivia 2025', icon: <Trophy className="text-yellow-500 w-5 h-5" /> }
];
