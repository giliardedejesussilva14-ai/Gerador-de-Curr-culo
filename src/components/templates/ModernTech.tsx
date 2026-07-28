import React from 'react';
import { ResumeData, TemplateSettings } from '../../types';
import { colorPalettes, fontFamilies } from '../../utils/themeUtils';
import { Terminal, Code2, Cpu, ExternalLink } from 'lucide-react';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
}

export const ModernTechTemplate: React.FC<Props> = ({ resume, settings }) => {
  const palette = colorPalettes[settings.colorScheme];
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  return (
    <div
      className="w-full bg-slate-900 text-slate-100 shadow-2xl min-h-[1050px] p-8 font-sans"
      style={{ fontFamily: fontFamilies[settings.fontFamily || 'inter'] }}
    >
      {/* Tech Header */}
      <div className="border-b border-slate-800 pb-6 mb-6 flex flex-col md:flex-row justify-between items-start gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono" style={{ color: palette.primaryLight }}>
            <Terminal className="w-4 h-4" />
            <span>curriculo.config.ts</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">{personalInfo.fullName || 'Seu Nome'}</h1>
          <p className="text-base font-semibold text-slate-300">{personalInfo.headline || 'Engenheiro de Software'}</p>
        </div>

        <div className="text-xs space-y-1 font-mono text-slate-400 bg-slate-800/80 p-3 rounded-lg border border-slate-700/60">
          {personalInfo.email && <div>email: &quot;{personalInfo.email}&quot;</div>}
          {personalInfo.phone && <div>tel: &quot;{personalInfo.phone}&quot;</div>}
          {personalInfo.location && <div>loc: &quot;{personalInfo.location}&quot;</div>}
          {personalInfo.linkedin && <div>linkedin: &quot;{personalInfo.linkedin}&quot;</div>}
          {personalInfo.website && <div>web: &quot;{personalInfo.website}&quot;</div>}
        </div>
      </div>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-6 bg-slate-800/50 p-4 rounded-lg border border-slate-700/50">
          <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-1 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" style={{ color: palette.primaryLight }} /> // Perfil & Objetivo
          </h2>
          <p className="text-xs leading-relaxed text-slate-300">{personalInfo.summary}</p>
        </section>
      )}

      {/* Skills Badges */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2 flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5" style={{ color: palette.primaryLight }} /> // Stack Técnica & Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s) => (
              <span
                key={s.id}
                className="text-[11px] font-mono px-2.5 py-1 rounded border bg-slate-800/90 text-slate-200 border-slate-700"
              >
                <span className="text-slate-500">&lt;</span>
                {s.name}
                {s.level ? <span className="text-slate-400"> level=&quot;{s.level}&quot;</span> : ''}
                <span className="text-slate-500"> /&gt;</span>
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-3 pb-1 border-b border-slate-800">
            // Experiência Profissional
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id} className="bg-slate-800/30 p-4 rounded-lg border border-slate-800">
                <div className="flex justify-between items-baseline font-bold text-xs">
                  <span className="text-white text-sm">{exp.position}</span>
                  <span className="text-xs font-mono text-slate-400">
                    {exp.startDate} – {exp.isCurrent ? 'Presente' : exp.endDate}
                  </span>
                </div>
                <div className="text-xs font-semibold text-slate-400 mb-2 font-mono" style={{ color: palette.primaryLight }}>
                  @{exp.company} {exp.location ? `(${exp.location})` : ''}
                </div>
                <p className="text-xs leading-relaxed text-slate-300 whitespace-pre-line font-sans">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects && projects.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-3 pb-1 border-b border-slate-800">
            // Projetos Notáveis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {projects.map((p) => (
              <div key={p.id} className="bg-slate-800/60 p-3 rounded border border-slate-700">
                <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                  <span>{p.title}</span>
                  {p.link && <ExternalLink className="w-3 h-3 text-slate-400" />}
                </div>
                <p className="text-xs text-slate-300">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Grid: Education & Languages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {education.length > 0 && (
          <section>
            <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2 pb-1 border-b border-slate-800">
              // Formação Acadêmica
            </h2>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="text-slate-300">
                  <p className="font-bold text-white">{edu.degree}</p>
                  <p className="text-slate-400 font-mono text-[11px]">{edu.institution} ({edu.endDate})</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {languages.length > 0 && (
          <section>
            <h2 className="text-xs uppercase font-mono font-bold text-slate-400 mb-2 pb-1 border-b border-slate-800">
              // Idiomas
            </h2>
            <div className="space-y-1 font-mono text-slate-300">
              {languages.map((l) => (
                <div key={l.id} className="flex justify-between">
                  <span>{l.name}</span>
                  <span className="text-slate-400">{l.fluency}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
