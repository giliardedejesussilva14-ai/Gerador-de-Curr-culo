import React from 'react';
import { Download, FileText, Sparkles, Wand2, RefreshCw, Printer, Eye, Edit3 } from 'lucide-react';

interface Props {
  onExportPDF: () => void;
  onExportDOCX: () => void;
  onOpenAIImport: () => void;
  onOpenAIVariations: () => void;
  onLoadSample: (type: 'tech' | 'executive' | 'creative') => void;
  onPrint: () => void;
  activeTab: 'edit' | 'preview';
  setActiveTab: (tab: 'edit' | 'preview') => void;
  isExporting: boolean;
}

export const Navbar: React.FC<Props> = ({
  onExportPDF,
  onExportDOCX,
  onOpenAIImport,
  onOpenAIVariations,
  onLoadSample,
  onPrint,
  activeTab,
  setActiveTab,
  isExporting,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-slate-900 text-white border-b border-slate-800 shadow-lg px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Logo & App Name */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-md">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1.5">
                Gerador de Currículo <span className="bg-blue-500/20 text-blue-400 text-[10px] px-2 py-0.5 rounded-full border border-blue-500/30">PRO</span>
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">Templates Profissionais & IA Integrada</p>
            </div>
          </div>

          {/* View Toggle on Mobile */}
          <div className="flex items-center bg-slate-800 p-1 rounded-lg md:hidden border border-slate-700">
            <button
              onClick={() => setActiveTab('edit')}
              className={`px-3 py-1 text-xs font-semibold rounded-md flex items-center gap-1 transition-all ${
                activeTab === 'edit' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" /> Editar
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1 text-xs font-semibold rounded-md flex items-center gap-1 transition-all ${
                activeTab === 'preview' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Ver PDF
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-center md:justify-end">
          {/* AI Magic Buttons */}
          <button
            onClick={onOpenAIImport}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition-all shadow-sm border border-indigo-400/30"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
            <span>Colar Texto / IA</span>
          </button>

          <button
            onClick={onOpenAIVariations}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-1.5 transition-all shadow-sm border border-purple-400/30"
          >
            <Wand2 className="w-3.5 h-3.5 text-purple-200" />
            <span>Variações IA</span>
          </button>

          {/* Sample Presets Dropdown */}
          <div className="relative group">
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1 transition-all">
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
              <span>Exemplos Prontos</span>
            </button>
            <div className="absolute right-0 top-full mt-1 hidden group-hover:block bg-slate-800 border border-slate-700 rounded-lg shadow-xl w-48 py-1 z-50">
              <button
                onClick={() => onLoadSample('tech')}
                className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-700 flex flex-col"
              >
                <span className="font-semibold text-white">Engenheiro Tech / Dev</span>
                <span className="text-[10px] text-slate-400">Desenvolvedor & Tech Lead</span>
              </button>
              <button
                onClick={() => onLoadSample('executive')}
                className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-700 flex flex-col border-t border-slate-700/50"
              >
                <span className="font-semibold text-white">Gerente Executivo / PMO</span>
                <span className="text-[10px] text-slate-400">Operações e Gestão</span>
              </button>
              <button
                onClick={() => onLoadSample('creative')}
                className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-700 flex flex-col border-t border-slate-700/50"
              >
                <span className="font-semibold text-white">UX / UI Product Designer</span>
                <span className="text-[10px] text-slate-400">Design Criativo</span>
              </button>
            </div>
          </div>

          <div className="h-4 w-px bg-slate-800 hidden md:block" />

          {/* Export Buttons */}
          <button
            onClick={onExportDOCX}
            className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-700 hover:bg-blue-600 text-white flex items-center gap-1.5 transition-all shadow-md active:scale-95 border border-blue-500/30"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Word (.docx)</span>
          </button>

          <button
            onClick={onExportPDF}
            disabled={isExporting}
            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-all shadow-md active:scale-95 disabled:opacity-50 border border-emerald-400/30"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Gerando PDF...' : 'Baixar PDF'}</span>
          </button>

          <button
            onClick={onPrint}
            title="Imprimir Currículo"
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all hidden sm:flex"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
