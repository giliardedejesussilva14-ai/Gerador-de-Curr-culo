import React, { useState } from 'react';
import { X, Wand2, Loader2, AlertCircle, Briefcase, Cpu, Palette, Search, Globe, Check } from 'lucide-react';
import { ResumeData } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentResume: ResumeData;
  onApplyVariation: (updatedResume: ResumeData) => void;
}

export const AIVariationsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  currentResume,
  onApplyVariation,
}) => {
  const [selectedType, setSelectedType] = useState<string>('executive');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const variations = [
    {
      id: 'executive',
      title: 'Foco Executivo & Liderança',
      description: 'Eleva o tom para gestão de equipes, ROI, KPIs, resultados financeiros e liderança de projetos.',
      icon: Briefcase,
      color: 'bg-blue-500/10 text-blue-600 border-blue-200',
    },
    {
      id: 'tech',
      title: 'Foco Técnico & Especialista',
      description: 'Destaca competências técnicas, frameworks, arquitetura de sistemas, metodologias e performance.',
      icon: Cpu,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',
    },
    {
      id: 'creative',
      title: 'Foco Criativo & Projetos',
      description: 'Linguagem dinâmica voltada para inovação, experiência do cliente, design e impacto visual.',
      icon: Palette,
      color: 'bg-purple-500/10 text-purple-600 border-purple-200',
    },
    {
      id: 'ats',
      title: 'Otimizado para ATS (Filtros de RH)',
      description: 'Ajusta descrições e habilidades para passar em softwares de seleção de vagas (Workday, Gupy, etc).',
      icon: Search,
      color: 'bg-amber-500/10 text-amber-600 border-amber-200',
    },
    {
      id: 'translate_en',
      title: 'Traduzir para Inglês (US/UK)',
      description: 'Traduz todo o conteúdo do currículo com precisão técnica e termos corporativos internacionais.',
      icon: Globe,
      color: 'bg-indigo-500/10 text-indigo-600 border-indigo-200',
    },
    {
      id: 'translate_es',
      title: 'Traduzir para Espanhol',
      description: 'Traduz todas as seções do currículo para o Espanhol corporativo e profissional.',
      icon: Globe,
      color: 'bg-rose-500/10 text-rose-600 border-rose-200',
    },
  ];

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/generate-variation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentResume,
          variationType: selectedType,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Falha ao gerar variação com IA.');
      }

      // Format updated data safely
      const updated: ResumeData = {
        ...currentResume,
        personalInfo: {
          ...currentResume.personalInfo,
          headline: data.data.personalInfo?.headline || currentResume.personalInfo.headline,
          summary: data.data.personalInfo?.summary || currentResume.personalInfo.summary,
        },
        experience: (data.data.experience || currentResume.experience).map((exp: any, idx: number) => ({
          ...currentResume.experience[idx],
          position: exp.position || currentResume.experience[idx]?.position || '',
          company: exp.company || currentResume.experience[idx]?.company || '',
          description: exp.description || currentResume.experience[idx]?.description || '',
        })),
        skills: (data.data.skills || currentResume.skills).map((sk: any, idx: number) => ({
          ...currentResume.skills[idx],
          name: sk.name || currentResume.skills[idx]?.name || '',
          category: sk.category || currentResume.skills[idx]?.category || '',
          level: sk.level || currentResume.skills[idx]?.level || '',
        })),
      };

      onApplyVariation(updated);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Erro ao reescrever currículo com IA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-400/30">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold">Gerar Variação do Currículo com IA</h2>
              <p className="text-xs text-slate-300">Escolha um objetivo profissional para reescrever seu perfil</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3">
            {variations.map((v) => {
              const Icon = v.icon;
              const isSelected = selectedType === v.id;
              return (
                <div
                  key={v.id}
                  onClick={() => setSelectedType(v.id)}
                  className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50/50 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className={`p-2 rounded-lg border ${v.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-slate-900">{v.title}</h3>
                      {isSelected && <Check className="w-4 h-4 text-purple-600" />}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{v.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
          >
            Cancelar
          </button>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-2 shadow-md active:scale-95 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Reescrevendo com IA...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Aplicar Variação</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
