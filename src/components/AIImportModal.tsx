import React, { useState } from 'react';
import { X, Sparkles, Loader2, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';
import { ResumeData } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onImportSuccess: (parsedData: ResumeData) => void;
}

export const AIImportModal: React.FC<Props> = ({ isOpen, onClose, onImportSuccess }) => {
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleParse = async () => {
    if (!rawText.trim()) {
      setError('Por favor, cole um texto antes de analisar.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/ai/parse-raw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Não foi possível extrair os dados.');
      }

      // Merge with default arrays if missing
      const parsed: ResumeData = {
        personalInfo: {
          fullName: data.data.personalInfo?.fullName || '',
          headline: data.data.personalInfo?.headline || '',
          email: data.data.personalInfo?.email || '',
          phone: data.data.personalInfo?.phone || '',
          location: data.data.personalInfo?.location || '',
          linkedin: data.data.personalInfo?.linkedin || '',
          website: data.data.personalInfo?.website || '',
          summary: data.data.personalInfo?.summary || '',
        },
        experience: (data.data.experience || []).map((exp: any, idx: number) => ({
          id: `exp-ai-${idx}-${Date.now()}`,
          position: exp.position || '',
          company: exp.company || '',
          location: exp.location || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || '',
          isCurrent: exp.isCurrent || false,
          description: exp.description || '',
        })),
        education: (data.data.education || []).map((edu: any, idx: number) => ({
          id: `edu-ai-${idx}-${Date.now()}`,
          degree: edu.degree || '',
          institution: edu.institution || '',
          startDate: edu.startDate || '',
          endDate: edu.endDate || '',
          description: edu.description || '',
        })),
        skills: (data.data.skills || []).map((sk: any, idx: number) => ({
          id: `sk-ai-${idx}-${Date.now()}`,
          name: typeof sk === 'string' ? sk : sk.name || '',
          category: sk.category || 'Técnica',
          level: sk.level || 'Avançado',
        })),
        languages: (data.data.languages || []).map((lang: any, idx: number) => ({
          id: `lang-ai-${idx}-${Date.now()}`,
          name: typeof lang === 'string' ? lang : lang.name || '',
          fluency: lang.fluency || 'Intermediário',
        })),
        certifications: (data.data.certifications || []).map((cert: any, idx: number) => ({
          id: `cert-ai-${idx}-${Date.now()}`,
          title: cert.title || '',
          issuer: cert.issuer || '',
          date: cert.date || '',
        })),
        projects: [],
      };

      onImportSuccess(parsed);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Falha ao processar texto com a IA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className="text-base font-bold">Importar Dados do Currículo via IA</h2>
              <p className="text-xs text-indigo-200">Cole seu texto do LinkedIn, currículo antigo ou biografia</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-indigo-600" />
              Cole aqui o seu texto bruto:
            </label>
            <textarea
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Cole aqui seu perfil do LinkedIn, currículo antigo em PDF/Word, histórico de trabalho ou resumo de carreira... A inteligência artificial irá extrair o nome, cargos, empresas, datas e habilidades automaticamente!"
              rows={10}
              className="w-full text-xs p-3.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-800 placeholder-slate-400 font-sans leading-relaxed"
            />
          </div>

          <div className="bg-indigo-50/80 p-3.5 rounded-xl border border-indigo-100 text-xs text-indigo-900 space-y-1">
            <p className="font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> O que a IA fará por você:
            </p>
            <ul className="list-disc list-inside text-indigo-800 space-y-0.5 pl-1 text-[11px]">
              <li>Organiza informações pessoais, cargos, datas e histórico acadêmico</li>
              <li>Reescreve e corrige gramática em Português profissional</li>
              <li>Extrai e categoriza habilidades técnicas e interpessoais</li>
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleParse}
            disabled={loading || !rawText.trim()}
            className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-2 shadow-md disabled:opacity-50 transition-all active:scale-95"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Analisando com IA...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <span>Gerar Currículo Estruturado</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
