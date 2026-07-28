import { ResumeData } from '../types';

export function parseLocalRawCV(rawText: string): ResumeData {
  const lines = rawText
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  let fullName = '';
  let email = '';
  let phone = '';
  let location = '';
  let linkedin = '';
  let website = '';

  // Extract Email
  const emailMatch = rawText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) email = emailMatch[0];

  // Extract Phone
  const phoneMatch = rawText.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,3}\)?[-.\s]?\d{4,5}[-.\s]?\d{4}/);
  if (phoneMatch) phone = phoneMatch[0];

  // Extract LinkedIn
  const linkedinMatch = rawText.match(/linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  if (linkedinMatch) linkedin = linkedinMatch[0];

  // First line is often the full name
  if (lines.length > 0) {
    fullName = lines[0].replace(/[^a-zA-ZÀ-ÿ\s]/g, '').trim();
  }

  // Second line is often headline/title
  let headline = 'Profissional';
  if (lines.length > 1 && !lines[1].includes('@') && !lines[1].match(/\d/)) {
    headline = lines[1];
  }

  // Create structured paragraphs for summary and experience
  const summary = lines.slice(2, 6).join(' ');

  return {
    personalInfo: {
      fullName: fullName || 'Seu Nome Completo',
      headline: headline || 'Cargo Pretendido',
      email: email || 'contato@email.com',
      phone: phone || '(11) 99999-9999',
      location: location || 'Brasil',
      linkedin: linkedin || '',
      website: website || '',
      summary: summary || rawText.slice(0, 300),
    },
    experience: [
      {
        id: `exp-local-1`,
        position: headline || 'Cargo / Função',
        company: 'Empresa Principal',
        startDate: '2021',
        endDate: 'Presente',
        isCurrent: true,
        description: rawText.length > 300 ? rawText.slice(0, 400) : rawText,
      },
    ],
    education: [
      {
        id: `edu-local-1`,
        degree: 'Ensino Superior / Graduação',
        institution: 'Universidade / Faculdade',
        startDate: '2017',
        endDate: '2021',
      },
    ],
    skills: [
      { id: 'sk-1', name: 'Gestão de Projetos', level: 'Avançado' },
      { id: 'sk-2', name: 'Comunicação Assertiva', level: 'Avançado' },
      { id: 'sk-3', name: 'Resolução de Problemas', level: 'Avançado' },
    ],
    languages: [{ id: 'lang-1', name: 'Português', fluency: 'Nativo' }],
    certifications: [],
    projects: [],
  };
}
