import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const CompactATSTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-white text-slate-900 shadow-xl p-8 min-h-[1050px]"
      style={{ fontFamily: fontFamilies[settings.fontFamily || 'inter'] }}
    >
      {/* ATS Header */}
      <div className="border-b-2 border-slate-900 pb-3 mb-4">
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">
          {personalInfo.fullName || 'SEU NOME COMPLETO'}
        </h1>
        <p className="text-sm font-semibold text-slate-700">{personalInfo.headline || 'CARGO PRETENDIDO'}</p>
        <div className="text-xs text-slate-600 flex flex-wrap gap-x-3 gap-y-0.5 mt-1 font-mono">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>| {personalInfo.phone}</span>}
          {personalInfo.location && <span>| {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>| {personalInfo.linkedin}</span>}
          {personalInfo.website && <span>| {personalInfo.website}</span>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
            SUMÁRIO EXECUTIVO
          </h2>
          <p className="text-xs leading-normal text-slate-800 text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-2">
            EXPERIÊNCIA PROFISSIONAL
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline text-xs font-bold text-slate-900">
                  <span>{exp.position} — {exp.company}</span>
                  <span className="font-mono text-[11px] text-slate-600">
                    {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                  </span>
                </div>
                {exp.location && <div className="text-[11px] text-slate-500 mb-0.5">{exp.location}</div>}
                <p className="text-[11px] leading-snug text-slate-800 whitespace-pre-line pl-2">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
            EDUCAÇÃO
          </h2>
          <div className="space-y-1 text-xs">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <span className="font-bold">{edu.degree}</span> — {edu.institution}
                </div>
                <span className="font-mono text-[11px] text-slate-600">{edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1.5">
            HABILIDADES TÉCNICAS E PALAVRAS-CHAVE
          </h2>
          <p className="text-xs text-slate-800 leading-normal font-mono">
            {skills.map((s) => s.name).join(', ')}
          </p>
        </section>
      )}

      {/* Languages & Certifications */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        {languages.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
              IDIOMAS
            </h2>
            <div className="space-y-0.5">
              {languages.map((l) => (
                <div key={l.id} className="flex justify-between text-[11px]">
                  <span className="font-semibold">{l.name}</span>
                  <span className="text-slate-600">{l.fluency}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-300 pb-0.5 mb-1">
              CERTIFICAÇÕES
            </h2>
            <div className="space-y-0.5 text-[11px]">
              {certifications.map((c) => (
                <div key={c.id}>
                  <span className="font-semibold">• {c.title}</span> ({c.issuer})
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
