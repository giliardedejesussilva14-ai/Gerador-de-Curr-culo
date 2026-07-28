import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';
import { Mail, Phone, MapPin, Linkedin, Globe, Sparkles } from 'lucide-react';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const CreativeBoldTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-slate-50 text-slate-800 shadow-2xl min-h-[1050px] rounded-lg overflow-hidden"
      style={{ fontFamily: fontFamilies[settings.fontFamily] }}
    >
      {/* Creative Gradient Header */}
      <div
        className="p-8 text-white relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${palette.primaryDark} 0%, ${palette.primary} 100%)`,
        }}
      >
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 justify-between">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" /> Curriculo Profissional
            </span>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight">{personalInfo.fullName || 'Seu Nome'}</h1>
            <p className="text-lg font-medium text-white/90">{personalInfo.headline || 'Design / Produto / Tech'}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3 text-xs text-white/80">
              {personalInfo.email && (
                <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded">
                  <Mail className="w-3 h-3" /> {personalInfo.email}
                </span>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded">
                  <Phone className="w-3 h-3" /> {personalInfo.phone}
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded">
                  <MapPin className="w-3 h-3" /> {personalInfo.location}
                </span>
              )}
              {personalInfo.linkedin && (
                <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded">
                  <Linkedin className="w-3 h-3" /> {personalInfo.linkedin}
                </span>
              )}
              {personalInfo.website && (
                <span className="flex items-center gap-1 bg-white/10 px-2.5 py-1 rounded">
                  <Globe className="w-3 h-3" /> {personalInfo.website}
                </span>
              )}
            </div>
          </div>

          {settings.showPhoto && personalInfo.photoUrl && (
            <div className="w-28 h-28 rounded-2xl ring-4 ring-white/30 overflow-hidden shrink-0 shadow-2xl">
              <img src={personalInfo.photoUrl} alt={personalInfo.fullName} className="w-full h-full object-cover" />
            </div>
          )}
        </div>
      </div>

      {/* Body Content */}
      <div className="p-8 space-y-6">
        {/* Summary Card */}
        {personalInfo.summary && (
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: palette.primary }}>
              Sobre Mim & Visão
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience Timeline */}
        {experience.length > 0 && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <h2 className="text-xs font-black uppercase tracking-wider mb-5 flex items-center gap-2" style={{ color: palette.primary }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: palette.primary }}></span>
              Trajetória Profissional
            </h2>

            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id} className="relative pl-6 border-l-2" style={{ borderColor: palette.primaryLight }}>
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: palette.primary }} />
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <h3 className="font-extrabold text-slate-900 text-sm">{exp.position}</h3>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full" style={{ backgroundColor: palette.accentBg, color: palette.primary }}>
                      {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-500 mb-2">{exp.company} {exp.location ? `| ${exp.location}` : ''}</p>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Grid for Skills, Education, Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Skills Pill Cloud */}
          {skills.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h2 className="text-xs font-black uppercase tracking-wider mb-3" style={{ color: palette.primary }}>
                Skills & Especialidades
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s.id}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all"
                    style={{ backgroundColor: palette.accentBg, color: palette.primaryDark, borderColor: palette.border }}
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {education.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h2 className="text-xs font-black uppercase tracking-wider mb-3" style={{ color: palette.primary }}>
                Formação & Aprendizado
              </h2>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-bold text-slate-900">{edu.degree}</p>
                    <p className="text-slate-500 font-medium">{edu.institution}</p>
                    <p className="text-slate-400 text-[11px]">{edu.startDate ? `${edu.startDate} - ` : ''}{edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Languages & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {languages.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h2 className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: palette.primary }}>
                Idiomas
              </h2>
              <div className="flex flex-wrap gap-2 text-xs">
                {languages.map((l) => (
                  <span key={l.id} className="bg-slate-100 text-slate-800 px-2.5 py-1 rounded font-medium">
                    {l.name} <span className="text-slate-500">({l.fluency})</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {certifications.length > 0 && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs">
              <h2 className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: palette.primary }}>
                Certificados
              </h2>
              <div className="space-y-1.5 text-xs">
                {certifications.map((c) => (
                  <p key={c.id} className="font-semibold text-slate-800">
                    • {c.title} <span className="text-slate-500 font-normal">— {c.issuer}</span>
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
