/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Biosensor {
  id: string;
  name: string;
  category: "Biosensors" | "Physical & Vital Sensors";
  type: string; // e.g., "ELECTROCHEMICAL", "MOLECULAR", "OPTICAL", "ELECTROPHYSIOLOGY", "THERMAL"
  principle: string; // e.g., "Amperometric", "Fluorescence", "Refractive Index", "Biopotential", "Photoplethysmography", "Resistive"
  description: string;
  summary: string;
  imageUrl: string;
  equation?: {
    title: string;
    text: string;
  };
  specifications: {
    label: string;
    value: string;
  }[];
  stages: {
    title: string;
    description: string;
  }[];
  clinicalApps: string[];
  referenceMaterials: {
    title: string;
    source: string;
    url: string;
  }[];
}

export interface DIYProject {
  id: string;
  name: string;
  tagline: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: string; // e.g., "Biomedical Engineering 101", "Sensor Development"
  duration: string; // e.g., "2.5 Hours"
  partsCount: number;
  description: string;
  longDescription: string;
  imageUrl: string;
  isSaved?: boolean;
  isCompleted?: boolean;
  billOfMaterials: {
    item: string;
    quantity: number;
  }[];
  assemblySteps: {
    stepNumber: number;
    title: string;
    content: string;
  }[];
  troubleshooting: {
    issue: string;
    solution: string;
  }[];
}

export interface JobOpportunity {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Internship" | "Contract";
  specialty: "Bioinformatics" | "Prosthetics" | "Medical Devices" | "Cell Culture";
  isNew?: boolean;
  isBookmarked?: boolean;
  category: "Internships" | "Workshops" | "Bootcamps";
  logoColor: string; // Tailwind bg color class
}

export interface ForumPost {
  id: string;
  authorName: string;
  authorTitle: string;
  avatarUrl: string;
  timeAgo: string;
  content: string;
  attachments?: {
    name: string;
    size: string;
    type: string;
  };
  likes: number;
  comments: number;
  hasLiked?: boolean;
  tags?: string[];
}

export interface DiscoveryArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  author: string;
  imageUrl: string;
}
