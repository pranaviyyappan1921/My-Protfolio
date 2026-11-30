export interface SocialLink {
  platform: 'github' | 'linkedin' | 'twitter' | 'email' | 'leetcode';
  url: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  detailedDescription: string;
  problemStatement: string;
  architectureApproach: string;
  keyImpact: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  graphicVariant: 'neural' | 'distributed' | 'vectordb' | 'analytics';
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  type: string;
  highlights: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  honors?: string;
  highlights: string[];
}

export interface SkillItem {
  name: string;
  highlight?: boolean;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface BentoHighlights {
  bioCard: {
    heading: string;
    paragraphs: string[];
    focusAreas: string[];
  };
  metricsCard: {
    title: string;
    metrics: {
      value: string;
      label: string;
      description: string;
    }[];
  };
  educationCard: {
    degree: string;
    institution: string;
    year: string;
    certifications: string[];
  };
  statusCard: {
    status: string;
    location: string;
    timezone: string;
    availableFor: string[];
  };
}

export interface PortfolioConfig {
  personal: {
    name: string;
    monogram: string;
    role: string;
    headline: string;
    tagline: string;
    location: string;
    availability: string;
    email: string;
    resumeUrl?: string;
    socials: SocialLink[];
  };
  bento: BentoHighlights;
  projects: ProjectItem[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  contact: {
    heading: string;
    subheading: string;
    emailPrompt: string;
    officeHoursNotice: string;
  };
}
