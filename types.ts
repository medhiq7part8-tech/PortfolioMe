
// Add React import to fix "Cannot find namespace 'React'" errors for React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  ctaText: string;
}

export interface Skill {
  name: string;
  percentage: number;
  icon: React.ReactNode;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  metric?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}