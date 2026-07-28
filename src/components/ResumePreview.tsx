import React from 'react';
import { ResumeData, TemplateSettings } from '../types';
import { ModernExecutiveTemplate } from './templates/ModernExecutive';
import { MinimalistCleanTemplate } from './templates/MinimalistClean';
import { CreativeBoldTemplate } from './templates/CreativeBold';
import { CorporateClassicTemplate } from './templates/CorporateClassic';
import { ModernTechTemplate } from './templates/ModernTech';
import { CompactATSTemplate } from './templates/CompactATS';
import { FileText, Maximize2, Minimize2, Sparkles, SlidersHorizontal } from 'lucide-react';

interface Props {
  resume: ResumeData;
  settings: TemplateSettings;
  onSettingsChange?: (newSettings: TemplateSettings) => void;
}

export const ResumePreview: React.FC<Props> = ({ resume, settings, onSettingsChange }) => {
  const renderTemplate = () => {
    switch (settings.templateId) {
      case 'modern-executive':
        return <ModernExecutiveTemplate resume={resume} settings={settings} />;
      case 'minimalist-clean':
        return <MinimalistCleanTemplate resume={resume} settings={settings} />;
      case 'creative-bold':
        return <CreativeBoldTemplate resume={resume} settings={settings} />;
      case 'corporate-classic':
        return <CorporateClassicTemplate resume={resume} settings={settings} />;
      case 'modern-tech':
        return <ModernTechTemplate resume={resume} settings={settings} />;
      case 'compact-ats':
        return <CompactATSTemplate resume={resume} settings={settings} />;
      default:
        return <ModernExecutiveTemplate resume={resume} settings={settings} />;
    }
  };

  const isFitToOnePage = !!settings.fitToOnePage;

  const toggleFitToOnePage = () => {
    if (!onSettingsChange) return;
    if (!isFitToOnePage) {
      onSettingsChange({
        ...settings,
        fitToOnePage: true,
        fontSize: 'sm',
        spacing: 'compact',
      });
    } else {
      onSettingsChange({
        ...settings,
        fitToOnePage: false,
        fontSize: 'md',
        spacing: 'comfortable',
      });
    }
  };

  return (
    <div className="w-full flex flex-col items-center py-4 bg-slate-100 min-h-screen">
      {/* Quick Layout Adjustment Bar */}
      {onSettingsChange && (
        <div className="w-full max-w-[850px] mb-4 bg-white p-3 rounded-2xl shadow-sm border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
          {/* Fit to 1 Page Toggle */}
          <button
            onClick={toggleFitToOnePage}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border shadow-xs ${
              isFitToOnePage
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-600 shadow-blue-500/20'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            {isFitToOnePage ? (
              <>
                <Minimize2 className="w-4 h-4 text-yellow-300" />
                <span>1 Única Página A4 (Ativado)</span>
                <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
                  Compacto
                </span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4 text-blue-600" />
                <span>Ajustar para Caber em 1 Página A4</span>
              </>
            )}
          </button>

          {/* Additional Quick Controls */}
          <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-400 font-semibold">Tamanho:</span>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => onSettingsChange({ ...settings, fontSize: sz })}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all ${
                      settings.fontSize === sz
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {sz === 'sm' ? 'P' : sz === 'md' ? 'M' : 'G'}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-400 font-semibold">Espaço:</span>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {(['compact', 'comfortable', 'spacious'] as const).map((sp) => (
                  <button
                    key={sp}
                    onClick={() => onSettingsChange({ ...settings, spacing: sp })}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-all ${
                      settings.spacing === sp
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {sp === 'compact' ? 'Compacto' : sp === 'comfortable' ? 'Médio' : 'Amplo'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* A4 Document Preview Frame */}
      <div
        id="resume-preview-container"
        className={`w-full max-w-[850px] transition-all duration-300 relative ${
          isFitToOnePage ? 'fit-one-page' : ''
        } font-size-${settings.fontSize || 'md'} spacing-${settings.spacing || 'comfortable'}`}
      >
        {isFitToOnePage && (
          <div className="absolute -top-3 left-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-md z-10 flex items-center gap-1.5 border border-white/20">
            <Sparkles className="w-3 h-3 text-yellow-300" />
            <span>Formato 1 Página A4 Otimizado</span>
          </div>
        )}
        {renderTemplate()}
      </div>
    </div>
  );
};

