import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, Loader2, ArrowRight, Wand2, Type, Layout, Palette } from 'lucide-react';
import { ResumeData, TemplateSettings, TemplateId, FontFamily, ColorScheme } from '../types';
import { parseLocalRawCV } from '../utils/localCVParser';

interface Props {
  onImportComplete: (resume: ResumeData, newSettings?: Partial<TemplateSettings>) => void;
  currentSettings: TemplateSettings;
}

export const QuickPasteImporter: React.FC<Props> = ({ onImportComplete, currentSettings }) => {
  const [rawText, setRawText] = useState('');
  const [loading, setLoading] = useState(false);
  const [targetTemplate, setTargetTemplate] = useState<TemplateId>('modern-executive');
  const [targetFont, setTargetFont] = useState<FontFamily>('plus-jakarta');
  const [targetColor, setTargetColor] = useState<ColorScheme>('navy');
  const [statusMessage, setStatusMessage] = useState<string>('');

  const handleConvert = async () => {
    if (!rawText.trim()) return;

    setLoading(true);
    setStatusMessage('Iniciando análise inteligente do texto...');

    try {
      // Step 1: Call server AI
      const res = await fetch('/api/ai/parse-raw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText }),
      });

      const data = await res.json();

      let parsed: ResumeData;

      if (res.ok && data.success && data.data) {
        setStatusMessage('Organizando seções, datas e habilidades...');
        parsed = {
          personalInfo: {
            fullName: data.data.personalInfo?.fullName || '',
            headline: data.data.personalInfo?.headline || '',
            email: data.data.personalInfo?.email || '',
            phone: data.data.personalInfo?.phone || '',
            location: data.data.personalInfo?.location || '',
            linkedin: data.data.personalInfo?.linkedin || '',
            website: data.data.personalInfo?.website || '',
            summary: data.data.personalInfo?.summary || '',
            photoUrl: '',
          },
          experience: (data.data.experience || []).map((exp: any, idx: number) => ({
            id: `exp-paste-${idx}-${Date.now()}`,
            position: exp.position || 'Cargo',
            company: exp.company || 'Empresa',
            location: exp.location || '',
            startDate: exp.startDate || '',
            endDate: exp.endDate || '',
            isCurrent: exp.isCurrent || false,
            description: exp.description || '',
          })),
          education: (data.data.education || []).map((edu: any, idx: number) => ({
            id: `edu-paste-${idx}-${Date.now()}`,
            degree: edu.degree || '',
            institution: edu.institution || '',
            startDate: edu.startDate || '',
            endDate: edu.endDate || '',
            description: edu.description || '',
          })),
          skills: (data.data.skills || []).map((sk: any, idx: number) => ({
            id: `sk-paste-${idx}-${Date.now()}`,
            name: typeof sk === 'string' ? sk : sk.name || '',
            category: sk.category || 'Geral',
            level: sk.level || 'Avançado',
          })),
          languages: (data.data.languages || []).map((lang: any, idx: number) => ({
            id: `lang-paste-${idx}-${Date.now()}`,
            name: typeof lang === 'string' ? lang : lang.name || '',
            fluency: lang.fluency || 'Intermediário',
          })),
          certifications: (data.data.certifications || []).map((cert: any, idx: number) => ({
            id: `cert-paste-${idx}-${Date.now()}`,
            title: cert.title || '',
            issuer: cert.issuer || '',
            date: cert.date || '',
          })),
          projects: [],
        };
      } else {
        // Fallback to local regex/smart parsing
        setStatusMessage('Extraindo dados do texto...');
        parsed = parseLocalRawCV(rawText);
      }

      // Apply complete update with selected modern template and font
      onImportComplete(parsed, {
        templateId: targetTemplate,
        fontFamily: targetFont,
        colorScheme: targetColor,
      });

      setRawText('');
    } catch (err) {
      console.error(err);
      // Fallback local
      const parsed = parseLocalRawCV(rawText);
      onImportComplete(parsed, {
        templateId: targetTemplate,
        fontFamily: targetFont,
        colorScheme: targetColor,
      });
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-slate-950 text-white rounded-2xl shadow-xl p-5 border border-indigo-500/30 mb-6">
      {/* Header Banner */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center border border-indigo-400/30 shrink-0 shadow-inner">
            <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              Colar Conteúdo Completo (Word / LinkedIn / PDF)
              <span className="text-[10px] bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                Instantâneo
              </span>
            </h2>
            <p className="text-xs text-indigo-200/90 mt-0.5">
              Cole o texto do seu currículo antigo ou feito em outro lugar. A IA estrutura e aplica o modelo moderno com tipografia de alta qualidade!
            </p>
          </div>
        </div>
      </div>

      {/* Main Textarea */}
      <div className="relative mb-4">
        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Cole aqui TODO o seu currículo bruto (ex: texto do Word, PDF, LinkedIn ou bloco de notas)... Exemplo:&#10;&#10;João da Silva&#10;Gerente de Operações | joao@email.com | (11) 99999-9999&#10;&#10;Resumo Profissional: Liderança de equipes e otimização de processos...&#10;Experiência:&#10;- Gerente de Projetos na Empresa X (2020 - Presente)&#10;..."
          rows={5}
          className="w-full text-xs p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-400 font-sans leading-relaxed shadow-inner"
        />

        {rawText.trim() && (
          <div className="absolute right-3 bottom-3 text-[11px] text-indigo-300 bg-indigo-950/80 px-2.5 py-1 rounded-md border border-indigo-800/50">
            {rawText.trim().split(/\s+/).length} palavras detectadas
          </div>
        )}
      </div>

      {/* Options Row: Choose Modern Template & Font before converting */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 pt-2 border-t border-slate-800">
        <div>
          <label className="block text-[11px] font-bold text-indigo-200 mb-1 flex items-center gap-1">
            <Layout className="w-3.5 h-3.5 text-indigo-400" /> Modelo Alvo:
          </label>
          <select
            value={targetTemplate}
            onChange={(e) => setTargetTemplate(e.target.value as TemplateId)}
            className="w-full text-xs p-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-medium focus:ring-1 focus:ring-indigo-500"
          >
            <option value="modern-executive">Executivo Moderno (2 Colunas)</option>
            <option value="minimalist-clean">Minimalista Clean (Coluna Única)</option>
            <option value="creative-bold">Criativo & Inovador (Linha do Tempo)</option>
            <option value="corporate-classic">Clássico Tradicional (Serifado)</option>
            <option value="modern-tech">Tech / Developer Dark Mode</option>
            <option value="compact-ats">Compacto ATS (Recrutadores)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-indigo-200 mb-1 flex items-center gap-1">
            <Type className="w-3.5 h-3.5 text-indigo-400" /> Tipografia Estilizada:
          </label>
          <select
            value={targetFont}
            onChange={(e) => setTargetFont(e.target.value as FontFamily)}
            className="w-full text-xs p-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-medium focus:ring-1 focus:ring-indigo-500"
          >
            <option value="plus-jakarta">Plus Jakarta Sans (Moderno & Limpo)</option>
            <option value="outfit">Outfit (Corporativo Geométrico)</option>
            <option value="syne">Syne (Design & Impacto Criativo)</option>
            <option value="playfair">Playfair Display (Serifado Luxo)</option>
            <option value="cormorant">Cormorant Garamond (Alta Costura)</option>
            <option value="lora">Lora (Editorial Leve)</option>
            <option value="space-grotesk">Space Grotesk (Tech Futuristic)</option>
            <option value="mono">JetBrains Mono (Dev Code)</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-indigo-200 mb-1 flex items-center gap-1">
            <Palette className="w-3.5 h-3.5 text-indigo-400" /> Cor Predominante:
          </label>
          <select
            value={targetColor}
            onChange={(e) => setTargetColor(e.target.value as ColorScheme)}
            className="w-full text-xs p-2 rounded-lg bg-slate-800 border border-slate-700 text-white font-medium focus:ring-1 focus:ring-indigo-500"
          >
            <option value="navy">Azul Marinho Executivo</option>
            <option value="royal">Azul Royal Vibrante</option>
            <option value="emerald">Verde Esmeralda</option>
            <option value="burgundy">Vinho Borgonha</option>
            <option value="purple">Roxo Violeta</option>
            <option value="slate">Grafite Slate</option>
            <option value="coral">Terracota Coral</option>
          </select>
        </div>
      </div>

      {/* Convert Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Formata nome, contatos, histórico, formação e habilidades automaticamente.</span>
        </div>

        <button
          onClick={handleConvert}
          disabled={loading || !rawText.trim()}
          className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-400 hover:to-pink-400 text-white flex items-center justify-center gap-2 shadow-lg shadow-purple-900/30 disabled:opacity-50 transition-all active:scale-95"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              <span>{statusMessage || 'Processando com IA...'}</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4 text-yellow-300" />
              <span>Gerar Currículo Moderno Agora</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
