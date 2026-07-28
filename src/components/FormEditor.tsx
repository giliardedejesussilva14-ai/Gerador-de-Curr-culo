import React, { useState } from 'react';
import {
  ResumeData,
  TemplateSettings,
  TemplateId,
  ColorScheme,
  FontFamily,
  ExperienceItem,
  EducationItem,
  SkillItem,
  LanguageItem,
  CertificationItem,
  ProjectItem,
} from '../types';
import {
  User,
  Briefcase,
  GraduationCap,
  Sparkles,
  Palette,
  Plus,
  Trash2,
  Globe,
  Award,
  Code,
  Wand2,
  Image as ImageIcon,
  Check,
  ChevronDown,
  ChevronUp,
  Upload,
  Camera,
  X,
} from 'lucide-react';

interface Props {
  resume: ResumeData;
  onChangeResume: (updated: ResumeData) => void;
  settings: TemplateSettings;
  onChangeSettings: (updated: TemplateSettings) => void;
}

export const FormEditor: React.FC<Props> = ({
  resume,
  onChangeResume,
  settings,
  onChangeSettings,
}) => {
  const [activeTab, setActiveTab] = useState<
    'personal' | 'experience' | 'education' | 'skills' | 'languages' | 'design'
  >('personal');

  const [aiLoading, setAiLoading] = useState<string | null>(null);

  // Helper to update personalInfo
  const handlePersonalChange = (field: string, value: string) => {
    onChangeResume({
      ...resume,
      personalInfo: {
        ...resume.personalInfo,
        [field]: value,
      },
    });
  };

  // Helper to handle local image file upload
  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (PNG, JPG, JPEG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        handlePersonalChange('photoUrl', dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // AI Helper: Generate Summary
  const handleGenerateSummary = async () => {
    setAiLoading('summary');
    try {
      const res = await fetch('/api/ai/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          headline: resume.personalInfo.headline,
          skills: resume.skills.map((s) => s.name),
          yearsOfExperience: `${resume.experience.length * 2}+ anos`,
        }),
      });
      const data = await res.json();
      if (data.success && data.summaries?.length > 0) {
        handlePersonalChange('summary', data.summaries[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(null);
    }
  };

  // AI Helper: Improve Experience Bullet
  const handleOptimizeExperience = async (expId: string, currentDesc: string, position: string) => {
    setAiLoading(`exp-${expId}`);
    try {
      const res = await fetch('/api/ai/optimize-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: currentDesc,
          jobTitle: position,
          targetRole: resume.personalInfo.headline,
        }),
      });
      const data = await res.json();
      if (data.success && data.variations?.length > 0) {
        const updatedExp = resume.experience.map((exp) =>
          exp.id === expId ? { ...exp, description: data.variations[0] } : exp
        );
        onChangeResume({ ...resume, experience: updatedExp });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(null);
    }
  };

  // --- Experience CRUD ---
  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      position: 'Novo Cargo / Posição',
      company: 'Nome da Empresa',
      location: 'Cidade, Estado',
      startDate: 'Jan 2023',
      endDate: 'Presente',
      isCurrent: true,
      description: '• Responsável por liderar a execução de projetos e otimização de processos.',
    };
    onChangeResume({ ...resume, experience: [newItem, ...resume.experience] });
  };

  const updateExperience = (id: string, field: keyof ExperienceItem, value: any) => {
    const updated = resume.experience.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onChangeResume({ ...resume, experience: updated });
  };

  const removeExperience = (id: string) => {
    onChangeResume({
      ...resume,
      experience: resume.experience.filter((exp) => exp.id !== id),
    });
  };

  // --- Education CRUD ---
  const addEducation = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: 'Bacharelado / Pós-Graduação',
      institution: 'Nome da Faculdade ou Universidade',
      startDate: '2019',
      endDate: '2023',
      description: '',
    };
    onChangeResume({ ...resume, education: [...resume.education, newItem] });
  };

  const updateEducation = (id: string, field: keyof EducationItem, value: string) => {
    const updated = resume.education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    onChangeResume({ ...resume, education: updated });
  };

  const removeEducation = (id: string) => {
    onChangeResume({
      ...resume,
      education: resume.education.filter((edu) => edu.id !== id),
    });
  };

  // --- Skills CRUD ---
  const [newSkillText, setNewSkillText] = useState('');
  const addSkill = () => {
    if (!newSkillText.trim()) return;
    const newItem: SkillItem = {
      id: `sk-${Date.now()}`,
      name: newSkillText.trim(),
      category: 'Técnica',
      level: 'Avançado',
    };
    onChangeResume({ ...resume, skills: [...resume.skills, newItem] });
    setNewSkillText('');
  };

  const removeSkill = (id: string) => {
    onChangeResume({
      ...resume,
      skills: resume.skills.filter((sk) => sk.id !== id),
    });
  };

  // --- Languages CRUD ---
  const addLanguage = () => {
    const newItem: LanguageItem = {
      id: `lang-${Date.now()}`,
      name: 'Inglês',
      fluency: 'Avançado / Fluente',
    };
    onChangeResume({ ...resume, languages: [...resume.languages, newItem] });
  };

  const updateLanguage = (id: string, field: keyof LanguageItem, value: string) => {
    const updated = resume.languages.map((l) => (l.id === id ? { ...l, [field]: value } : l));
    onChangeResume({ ...resume, languages: updated });
  };

  const removeLanguage = (id: string) => {
    onChangeResume({ ...resume, languages: resume.languages.filter((l) => l.id !== id) });
  };

  // --- Certifications CRUD ---
  const addCertification = () => {
    const newItem: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: 'Nome do Certificado',
      issuer: 'Instituição / Emissor',
      date: '2023',
    };
    onChangeResume({ ...resume, certifications: [...resume.certifications, newItem] });
  };

  const updateCertification = (id: string, field: keyof CertificationItem, value: string) => {
    const updated = resume.certifications.map((c) => (c.id === id ? { ...c, [field]: value } : c));
    onChangeResume({ ...resume, certifications: updated });
  };

  const removeCertification = (id: string) => {
    onChangeResume({ ...resume, certifications: resume.certifications.filter((c) => c.id !== id) });
  };

  const templatesList: { id: TemplateId; name: string; desc: string }[] = [
    { id: 'modern-executive', name: 'Executivo Moderno', desc: 'Cabeçalho colorido e layout em 2 colunas para impacto máximo.' },
    { id: 'minimalist-clean', name: 'Minimalista Clean', desc: 'Design limpo de coluna única com foco em legibilidade e tipografia.' },
    { id: 'creative-bold', name: 'Criativo & Inovador', desc: 'Gradiente dinâmico, linha do tempo e tags visuais para skills.' },
    { id: 'corporate-classic', name: 'Clássico Tradicional', desc: 'Layout atemporal com fonte serifada ideal para finanças e direito.' },
    { id: 'modern-tech', name: 'Tech / Developer Dark', desc: 'Estilo escuro moderno para desenvolvedores e engenheiros.' },
    { id: 'compact-ats', name: 'Compacto ATS', desc: 'Densidade alta de informações otimizada para robôs de recrutamento.' },
  ];

  const colorsList: { id: ColorScheme; name: string; bg: string }[] = [
    { id: 'navy', name: 'Azul Marinho', bg: '#1E3A8A' },
    { id: 'emerald', name: 'Verde Esmeralda', bg: '#065F46' },
    { id: 'royal', name: 'Azul Royal', bg: '#2563EB' },
    { id: 'burgundy', name: 'Vinho / Borgonha', bg: '#881337' },
    { id: 'slate', name: 'Grafite / Slate', bg: '#334155' },
    { id: 'purple', name: 'Roxo Executivo', bg: '#581C87' },
    { id: 'coral', name: 'Terracota / Coral', bg: '#C2410C' },
  ];

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Navigation Tabs Header */}
      <div className="flex border-b border-slate-200 overflow-x-auto bg-slate-50/80 p-1.5 gap-1 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('design')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'design'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Design & Layout</span>
        </button>

        <button
          onClick={() => setActiveTab('personal')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'personal'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Dados Pessoais</span>
        </button>

        <button
          onClick={() => setActiveTab('experience')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'experience'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Experiências</span>
          <span className="bg-slate-200 text-slate-700 rounded-full px-1.5 py-0.2 text-[10px]">
            {resume.experience.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'education'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          <span>Educação</span>
        </button>

        <button
          onClick={() => setActiveTab('skills')}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all whitespace-nowrap ${
            activeTab === 'skills'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Skills & Idiomas</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-6">
        {/* DESIGN & TEMPLATE TAB */}
        {activeTab === 'design' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Template Chooser */}
            <div>
              <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3">
                Escolha o Modelo de Design
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {templatesList.map((t) => {
                  const isSelected = settings.templateId === t.id;
                  return (
                    <div
                      key={t.id}
                      onClick={() => onChangeSettings({ ...settings, templateId: t.id })}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/40 shadow-xs'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900">{t.name}</span>
                        {isSelected && (
                          <span className="bg-blue-600 text-white p-0.5 rounded-full">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500">{t.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Color Schemes */}
            <div>
              <h3 className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-3">
                Paleta de Cores
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {colorsList.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => onChangeSettings({ ...settings, colorScheme: c.id })}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                      settings.colorScheme === c.id
                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-800'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full shadow-xs" style={{ backgroundColor: c.bg }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Layout & Single-Page Options Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
                  <span>Tipografia Estilizada</span>
                  <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100">8 Fontes Exclusivas</span>
                </label>
                <select
                  value={settings.fontFamily}
                  onChange={(e) =>
                    onChangeSettings({ ...settings, fontFamily: e.target.value as FontFamily })
                  }
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 bg-white font-medium"
                >
                  <option value="plus-jakarta">✨ Plus Jakarta Sans (Moderno Executivo, Limpo & Fluido)</option>
                  <option value="outfit">💼 Outfit (Geométrico Corporativo & Elegante)</option>
                  <option value="syne">🎨 Syne (Criativo, Marcante & Design de Impacto)</option>
                  <option value="playfair">🏛️ Playfair Display (Serifado de Luxo & Tradicional)</option>
                  <option value="cormorant">📜 Cormorant Garamond (Alta Costura & Direito/Finanças)</option>
                  <option value="lora">📖 Lora (Editorial Leve & Alta Legibilidade)</option>
                  <option value="space-grotesk">🚀 Space Grotesk (Tech Futuristic & Engenharia)</option>
                  <option value="mono">💻 JetBrains Mono (Dev Code & Exato)</option>
                  <option value="inter">Modern Sans (Básico)</option>
                  <option value="serif">Classico Serif (Básico)</option>
                </select>
              </div>

              <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Exibir Foto de Perfil</span>
                  <span className="text-[11px] text-slate-500">Foto no cabeçalho dos modelos compatíveis</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.showPhoto}
                  onChange={(e) => onChangeSettings({ ...settings, showPhoto: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Single Page A4 Auto-Fit Card & Size/Spacing Controls */}
            <div className="pt-4 border-t border-slate-200 space-y-4">
              <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 rounded-xl flex items-center justify-between gap-4 shadow-sm border border-blue-800/40">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-white flex items-center gap-2">
                    📄 Fazer Caber em 1 Única Página (A4)
                    <span className="text-[10px] bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase">
                      Recomendado
                    </span>
                  </span>
                  <p className="text-[11px] text-blue-200">
                    Ajusta dinamicamente margens, paddings e fontes para garantir que todo o currículo caiba perfeitamente em 1 folha A4 sem cortes.
                  </p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={!!settings.fitToOnePage}
                    onChange={(e) =>
                      onChangeSettings({
                        ...settings,
                        fitToOnePage: e.target.checked,
                        fontSize: e.target.checked ? 'sm' : settings.fontSize,
                        spacing: e.target.checked ? 'compact' : settings.spacing,
                      })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Tamanho do Texto</label>
                  <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, fontSize: 'sm' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.fontSize === 'sm' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Pequeno (1 Pág)
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, fontSize: 'md' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.fontSize === 'md' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Médio
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, fontSize: 'lg' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.fontSize === 'lg' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Grande
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Espaçamento Vertical</label>
                  <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, spacing: 'compact' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.spacing === 'compact' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Compacto
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, spacing: 'comfortable' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.spacing === 'comfortable' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Confortável
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeSettings({ ...settings, spacing: 'spacious' })}
                      className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                        settings.spacing === 'spacious' ? 'bg-white text-blue-600 shadow-xs' : 'text-slate-600'
                      }`}
                    >
                      Amplo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PERSONAL INFO TAB */}
        {activeTab === 'personal' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nome Completo</label>
                <input
                  type="text"
                  value={resume.personalInfo.fullName}
                  onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                  placeholder="Ex: Carlos Eduardo Silva"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cargo Pretendido / Título</label>
                <input
                  type="text"
                  value={resume.personalInfo.headline}
                  onChange={(e) => handlePersonalChange('headline', e.target.value)}
                  placeholder="Ex: Gerente de Projetos Sênior"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">E-mail de Contato</label>
                <input
                  type="email"
                  value={resume.personalInfo.email}
                  onChange={(e) => handlePersonalChange('email', e.target.value)}
                  placeholder="seu.email@dominio.com"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Telefone / WhatsApp</label>
                <input
                  type="text"
                  value={resume.personalInfo.phone}
                  onChange={(e) => handlePersonalChange('phone', e.target.value)}
                  placeholder="+55 (11) 99999-9999"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Cidade / Estado</label>
                <input
                  type="text"
                  value={resume.personalInfo.location}
                  onChange={(e) => handlePersonalChange('location', e.target.value)}
                  placeholder="São Paulo, SP"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Perfil no LinkedIn</label>
                <input
                  type="text"
                  value={resume.personalInfo.linkedin || ''}
                  onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/seu-perfil"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Website / Portfolio</label>
                <input
                  type="text"
                  value={resume.personalInfo.website || ''}
                  onChange={(e) => handlePersonalChange('website', e.target.value)}
                  placeholder="meuportfolio.com"
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Local Photo Upload Area */}
              <div className="sm:col-span-2 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-xs font-bold text-slate-800 mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-blue-600" />
                    Foto de Perfil do Currículo
                  </span>
                  <span className="text-[10px] text-slate-500 font-normal">
                    Selecione um arquivo local do celular ou computador
                  </span>
                </label>

                {resume.personalInfo.photoUrl ? (
                  <div className="flex items-center gap-4 bg-white p-3 rounded-lg border border-slate-200">
                    <img
                      src={resume.personalInfo.photoUrl}
                      alt="Foto do perfil"
                      className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-xs"
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-xs font-bold text-slate-800">Foto Carregada com Sucesso</p>
                      <p className="text-[11px] text-slate-500 truncate max-w-xs">
                        {resume.personalInfo.photoUrl.startsWith('data:')
                          ? 'Imagem local anexada'
                          : resume.personalInfo.photoUrl}
                      </p>
                      <div className="flex gap-2 pt-1">
                        <label className="cursor-pointer text-[11px] font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md border border-blue-200 transition-colors inline-flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>Trocar Foto</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoFileUpload}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => handlePersonalChange('photoUrl', '')}
                          className="text-[11px] font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-2.5 py-1 rounded-md border border-red-200 transition-colors inline-flex items-center gap-1"
                        >
                          <X className="w-3 h-3" />
                          <span>Remover</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-col sm:flex-row items-center gap-3">
                      <label className="w-full sm:w-auto flex-1 cursor-pointer bg-white hover:bg-blue-50/50 border-2 border-dashed border-slate-300 hover:border-blue-500 rounded-xl p-3.5 text-center transition-all flex items-center justify-center gap-2 group">
                        <Upload className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                        <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600">
                          Escolher Foto do Seu Dispositivo (PC / Celular)
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <div className="h-px bg-slate-200 flex-1" />
                      <span>ou cole o link de uma foto da internet</span>
                      <div className="h-px bg-slate-200 flex-1" />
                    </div>

                    <input
                      type="text"
                      value={resume.personalInfo.photoUrl || ''}
                      onChange={(e) => handlePersonalChange('photoUrl', e.target.value)}
                      placeholder="https://exemplo.com/minha-foto.jpg"
                      className="w-full text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 bg-white"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Summary with AI Writer */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">Resumo Profissional / Perfil</label>
                <button
                  type="button"
                  onClick={handleGenerateSummary}
                  disabled={aiLoading === 'summary'}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-200 transition-all"
                >
                  <Sparkles className="w-3 h-3 text-indigo-500" />
                  <span>{aiLoading === 'summary' ? 'Gerando...' : 'Gerar Resumo com IA'}</span>
                </button>
              </div>
              <textarea
                value={resume.personalInfo.summary}
                onChange={(e) => handlePersonalChange('summary', e.target.value)}
                rows={4}
                placeholder="Escreva uma breve apresentação destacando suas maiores conquistas, anos de experiência e principais especialidades..."
                className="w-full text-xs p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 text-slate-800 leading-relaxed"
              />
            </div>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Histórico Profissional
              </span>
              <button
                onClick={addExperience}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1 shadow-xs transition-all"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar Experiência
              </button>
            </div>

            {resume.experience.map((exp, index) => (
              <div key={exp.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3 relative group">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-700">Experiência #{index + 1}</span>
                  <button
                    onClick={() => removeExperience(exp.id)}
                    className="p-1 rounded text-red-500 hover:bg-red-50 hover:text-red-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Cargo / Posição</label>
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Empresa</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Data Início</label>
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                      placeholder="Ex: Jan 2021"
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Data Fim / Atual</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        disabled={exp.isCurrent}
                        value={exp.isCurrent ? 'Presente' : exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        placeholder="Ex: Mar 2023"
                        className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white disabled:bg-slate-100"
                      />
                      <label className="flex items-center gap-1 text-[11px] font-semibold text-slate-600 shrink-0">
                        <input
                          type="checkbox"
                          checked={exp.isCurrent}
                          onChange={(e) => updateExperience(exp.id, 'isCurrent', e.target.checked)}
                          className="rounded border-slate-300 text-blue-600"
                        />
                        <span>Atual</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Description + AI Optimizer */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-bold text-slate-600">Descrição e Conquistas (Tópicos)</label>
                    <button
                      type="button"
                      onClick={() => handleOptimizeExperience(exp.id, exp.description, exp.position)}
                      disabled={aiLoading === `exp-${exp.id}`}
                      className="text-[10px] font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-2 py-0.5 rounded flex items-center gap-1"
                    >
                      <Wand2 className="w-3 h-3" />
                      <span>{aiLoading === `exp-${exp.id}` ? 'Otimizando...' : 'Otimizar Frases com IA'}</span>
                    </button>
                  </div>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                    rows={3}
                    placeholder="• Descreva suas responsabilidades e conquistas quantificáveis..."
                    className="w-full text-xs p-2.5 rounded-lg border border-slate-300 bg-white"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Formação Acadêmica & Cursos
              </span>
              <button
                onClick={addEducation}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar Formação
              </button>
            </div>

            {resume.education.map((edu, idx) => (
              <div key={edu.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-slate-700">Formação #{idx + 1}</span>
                  <button
                    onClick={() => removeEducation(edu.id)}
                    className="p-1 rounded text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Curso / Grau</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Ex: Bacharelado em Administração"
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Instituição</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      placeholder="Ex: Universidade de São Paulo"
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Ano de Início</label>
                    <input
                      type="text"
                      value={edu.startDate || ''}
                      onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                      placeholder="2018"
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-600 mb-1">Ano de Conclusão</label>
                    <input
                      type="text"
                      value={edu.endDate || ''}
                      onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                      placeholder="2022"
                      className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SKILLS & LANGUAGES TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Skills */}
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                Habilidades & Competências
              </span>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newSkillText}
                  onChange={(e) => setNewSkillText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Digite uma nova habilidade (ex: React, Liderança, Figma)..."
                  className="flex-1 text-xs p-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {resume.skills.map((sk) => (
                  <span
                    key={sk.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                  >
                    <span>{sk.name}</span>
                    <button
                      onClick={() => removeSkill(sk.id)}
                      className="text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Idiomas
                </span>
                <button
                  onClick={addLanguage}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar Idioma
                </button>
              </div>

              <div className="space-y-2">
                {resume.languages.map((lang) => (
                  <div key={lang.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <input
                      type="text"
                      value={lang.name}
                      onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)}
                      placeholder="Idioma"
                      className="text-xs p-1.5 rounded-lg border border-slate-300 bg-white flex-1"
                    />
                    <input
                      type="text"
                      value={lang.fluency}
                      onChange={(e) => updateLanguage(lang.id, 'fluency', e.target.value)}
                      placeholder="Fluência (ex: Nativo, Fluente)"
                      className="text-xs p-1.5 rounded-lg border border-slate-300 bg-white flex-1"
                    />
                    <button
                      onClick={() => removeLanguage(lang.id)}
                      className="p-1 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Certificações & Cursos
                </span>
                <button
                  onClick={addCertification}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Adicionar Certificado
                </button>
              </div>

              <div className="space-y-2">
                {resume.certifications.map((cert) => (
                  <div key={cert.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200">
                    <input
                      type="text"
                      value={cert.title}
                      onChange={(e) => updateCertification(cert.id, 'title', e.target.value)}
                      placeholder="Título da Certificação"
                      className="text-xs p-1.5 rounded-lg border border-slate-300 bg-white flex-1"
                    />
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, 'issuer', e.target.value)}
                      placeholder="Emissor / Órgão"
                      className="text-xs p-1.5 rounded-lg border border-slate-300 bg-white flex-1"
                    />
                    <button
                      onClick={() => removeCertification(cert.id)}
                      className="p-1 text-slate-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
