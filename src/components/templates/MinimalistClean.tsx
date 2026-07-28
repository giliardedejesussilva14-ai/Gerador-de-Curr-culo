import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const MinimalistCleanTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-white text-slate-900 shadow-xl p-10 min-h-[1050px] max-w-[800px] mx-auto"
      style={{ fontFamily: fontFamilies[settings.fontFamily] }}
    >
      {/* Centered Minimal Header */}
      <div className="text-center pb-6 mb-6 border-b border-slate-200">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
          {personalInfo.fullName || 'Seu Nome Completo'}
        </h1>
        <p className="text-base font-medium mt-1" style={{ color: palette.primary }}>
          {personalInfo.headline || 'Cargo Pretendido'}
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>• {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2">Perfil</h2>
          <p className="text-sm leading-relaxed text-slate-800">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-3 border-b pb-1" style={{ borderColor: palette.border }}>
            Experiência Profissional
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-semibold text-sm">
                  <span className="text-slate-900">{exp.position} <span className="font-normal text-slate-500">— {exp.company}</span></span>
                  <span className="text-xs text-slate-500 font-mono">
                    {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                  </span>
                </div>
                {exp.location && <div className="text-xs text-slate-400 mb-1">{exp.location}</div>}
                <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-line mt-1">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-3 border-b pb-1" style={{ borderColor: palette.border }}>
            Formação Acadêmica
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  <span className="text-slate-600">, {edu.institution}</span>
                </div>
                <span className="text-slate-400 font-mono">{edu.startDate ? `${edu.startDate} - ` : ''}{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2 border-b pb-1" style={{ borderColor: palette.border }}>
            Competências Principais
          </h2>
          <div className="text-xs text-slate-800 leading-relaxed">
            {skills.map((s) => s.name + (s.level ? ` (${s.level})` : '')).join('  •  ')}
          </div>
        </section>
      )}

      {/* Languages & Certifications Grid */}
      <div className="grid grid-cols-2 gap-6 text-xs">
        {languages.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2 border-b pb-1" style={{ borderColor: palette.border }}>
              Idiomas
            </h2>
            <div className="space-y-1">
              {languages.map((l) => (
                <div key={l.id} className="flex justify-between text-slate-800">
                  <span className="font-medium">{l.name}</span>
                  <span className="text-slate-500">{l.fluency}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs uppercase tracking-widest font-bold text-slate-400 mb-2 border-b pb-1" style={{ borderColor: palette.border }}>
              Certificações
            </h2>
            <div className="space-y-1">
              {certifications.map((c) => (
                <div key={c.id} className="text-slate-800">
                  <span className="font-semibold">{c.title}</span> <span className="text-slate-500">({c.issuer})</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
