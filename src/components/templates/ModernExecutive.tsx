import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';
import { Mail, Phone, MapPin, Linkedin, Globe, Briefcase, GraduationCap, Award, Code, Globe2 } from 'lucide-react';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const ModernExecutiveTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-white text-slate-800 shadow-xl overflow-hidden rounded-sm min-h-[1050px]"
      style={{ fontFamily: fontFamilies[settings.fontFamily] }}
    >
      {/* Top Banner Header */}
      <div
        className="px-8 py-8 text-white relative flex flex-col md:flex-row items-center md:items-start gap-6 justify-between"
        style={{ backgroundColor: palette.primary }}
      >
        <div className="flex-1 space-y-2 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight drop-shadow-xs">
            {personalInfo.fullName || 'Seu Nome Completo'}
          </h1>
          <p className="text-lg md:text-xl font-medium opacity-90 tracking-wide" style={{ color: palette.accentBg }}>
            {personalInfo.headline || 'Cargo Pretendido'}
          </p>

          {/* Contact Details Grid */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-xs md:text-sm pt-2 opacity-95">
            {personalInfo.email && (
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {personalInfo.location}
              </span>
            )}
            {personalInfo.linkedin && (
              <span className="flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5" />
                {personalInfo.linkedin}
              </span>
            )}
            {personalInfo.website && (
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                {personalInfo.website}
              </span>
            )}
          </div>
        </div>

        {/* Photo Avatar if enabled */}
        {settings.showPhoto && personalInfo.photoUrl && (
          <div className="w-28 h-28 rounded-full border-4 border-white/30 overflow-hidden shrink-0 shadow-lg">
            <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      {/* Main Two-Column Layout */}
      <div className="p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left / Main Column (7 cols) */}
        <div className="md:col-span-7 space-y-6">
          {/* Summary */}
          {personalInfo.summary && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-2 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <span>Perfil Profissional</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">{personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-4 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <Briefcase className="w-4 h-4" />
                <span>Experiência Profissional</span>
              </h2>
              <div className="space-y-5">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-3 border-l-2" style={{ borderColor: palette.primaryLight }}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <h3 className="text-base font-bold text-slate-900">{exp.position}</h3>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: palette.accentBg, color: palette.primary }}>
                        {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-slate-600 mb-2">
                      {exp.company} {exp.location ? `• ${exp.location}` : ''}
                    </div>
                    <div className="text-xs leading-relaxed text-slate-700 whitespace-pre-line space-y-1">
                      {exp.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects && projects.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-3 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <Code className="w-4 h-4" />
                <span>Projetos em Destaque</span>
              </h2>
              <div className="space-y-3">
                {projects.map((proj) => (
                  <div key={proj.id} className="bg-slate-50 p-3 rounded border border-slate-100">
                    <div className="flex items-center justify-between font-bold text-xs text-slate-900">
                      <span>{proj.title}</span>
                      {proj.link && <span className="text-slate-500 font-normal">{proj.link}</span>}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar Column (5 cols) */}
        <div className="md:col-span-5 space-y-6">
          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-3 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <span>Habilidades e Competências</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="text-xs px-2.5 py-1 rounded font-medium border"
                    style={{
                      backgroundColor: palette.accentBg,
                      color: palette.primaryDark,
                      borderColor: palette.border,
                    }}
                  >
                    {skill.name} {skill.level ? `(${skill.level})` : ''}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-3 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Formação Acadêmica</span>
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs space-y-0.5">
                    <p className="font-bold text-slate-900">{edu.degree}</p>
                    <p className="text-slate-600 font-medium">{edu.institution}</p>
                    <p className="text-slate-400 text-[11px]">{edu.startDate ? `${edu.startDate} - ` : ''}{edu.endDate}</p>
                    {edu.description && <p className="text-slate-500 mt-1">{edu.description}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-3 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <Globe2 className="w-4 h-4" />
                <span>Idiomas</span>
              </h2>
              <div className="space-y-1.5 text-xs">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center bg-slate-50 px-2.5 py-1.5 rounded">
                    <span className="font-semibold text-slate-800">{lang.name}</span>
                    <span className="text-slate-500">{lang.fluency}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <div>
              <h2
                className="text-xs uppercase tracking-wider font-bold mb-3 pb-1 border-b flex items-center gap-2"
                style={{ color: palette.primary, borderColor: palette.border }}
              >
                <Award className="w-4 h-4" />
                <span>Certificações</span>
              </h2>
              <div className="space-y-2 text-xs">
                {certifications.map((cert) => (
                  <div key={cert.id} className="border-l-2 pl-2" style={{ borderColor: palette.primaryLight }}>
                    <p className="font-bold text-slate-900">{cert.title}</p>
                    <p className="text-slate-500">{cert.issuer} {cert.date ? `(${cert.date})` : ''}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
