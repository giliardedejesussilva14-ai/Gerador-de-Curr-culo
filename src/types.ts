export interface PersonalInfo {
  fullName: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  website?: string;
  summary: string;
  photoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location?: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  startDate?: string;
  endDate?: string;
  description?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category?: 'Técnica' | 'Interpessoal' | 'Ferramentas' | 'Idiomas' | string;
  level?: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Especialista' | string;
}

export interface LanguageItem {
  id: string;
  name: string;
  fluency: string; // Ex: Nativo, Fluente, Avançado, Intermediário
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  link?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  languages: LanguageItem[];
  certifications: CertificationItem[];
  projects: ProjectItem[];
}

export type TemplateId =
  | 'modern-executive'
  | 'minimalist-clean'
  | 'creative-bold'
  | 'corporate-classic'
  | 'modern-tech'
  | 'compact-ats';

export type ColorScheme =
  | 'navy'
  | 'emerald'
  | 'royal'
  | 'burgundy'
  | 'slate'
  | 'purple'
  | 'coral';

export type FontFamily =
  | 'plus-jakarta'
  | 'outfit'
  | 'playfair'
  | 'syne'
  | 'space-grotesk'
  | 'cormorant'
  | 'lora'
  | 'mono'
  | 'inter'
  | 'serif';

export interface TemplateSettings {
  templateId: TemplateId;
  colorScheme: ColorScheme;
  fontFamily: FontFamily;
  showPhoto: boolean;
  fontSize: 'sm' | 'md' | 'lg';
  spacing: 'compact' | 'comfortable' | 'spacious';
  fitToOnePage?: boolean;
}

export interface ColorPalette {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accentBg: string;
  text: string;
  textMuted: string;
  border: string;
}
