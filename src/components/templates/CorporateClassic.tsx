import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const CorporateClassicTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-white text-slate-900 shadow-xl p-10 min-h-[1050px]"
      style={{ fontFamily: fontFamilies[settings.fontFamily || 'serif'] }}
    >
      {/* Traditional Centered Header */}
      <div className="text-center pb-4 border-b-2" style={{ borderColor: palette.primary }}>
        <h1 className="text-3xl font-bold tracking-normal uppercase" style={{ color: palette.primaryDark }}>
          {personalInfo.fullName || 'SEU NOME COMPLETO'}
        </h1>
        <p className="text-base font-semibold italic mt-1 text-slate-700">{personalInfo.headline || 'Cargo Pretendido'}</p>

        <div className="flex flex-wrap justify-center items-center gap-3 text-xs text-slate-600 mt-2 font-sans">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.location && <span>| {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>| {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b mb-2 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
            Resumo Profissional
          </h2>
          <p className="text-xs leading-relaxed text-slate-800 text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b mb-3 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
            Experiência Profissional
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline font-bold text-xs text-slate-900">
                  <span>{exp.position} — <span className="font-semibold italic text-slate-700">{exp.company}</span></span>
                  <span className="text-[11px] font-normal text-slate-600">
                    {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                  </span>
                </div>
                {exp.location && <p className="text-[11px] text-slate-500 italic mb-1">{exp.location}</p>}
                <p className="text-xs leading-relaxed text-slate-800 whitespace-pre-line">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b mb-2 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
            Formação Acadêmica
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-slate-900">{edu.degree}</span>
                  <span className="text-slate-700 italic"> — {edu.institution}</span>
                </div>
                <span className="text-[11px] text-slate-600">{edu.startDate ? `${edu.startDate} - ` : ''}{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mt-5">
          <h2 className="text-sm font-bold uppercase tracking-wider border-b mb-2 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
            Competências e Qualificações
          </h2>
          <p className="text-xs text-slate-800 leading-normal">
            {skills.map((s) => s.name + (s.level ? ` (${s.level})` : '')).join(' • ')}
          </p>
        </section>
      )}

      {/* Languages & Certifications */}
      <div className="grid grid-cols-2 gap-6 mt-5 text-xs">
        {languages.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b mb-1.5 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
              Idiomas
            </h2>
            <div className="space-y-1">
              {languages.map((l) => (
                <div key={l.id} className="flex justify-between">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-slate-600 italic">{l.fluency}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider border-b mb-1.5 pb-0.5" style={{ color: palette.primary, borderColor: palette.border }}>
              Certificações
            </h2>
            <div className="space-y-1">
              {certifications.map((c) => (
                <div key={c.id}>
                  <span className="font-semibold">• {c.title}</span> <span className="text-slate-600">({c.issuer})</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
