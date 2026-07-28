import React, { useState } from 'react';
import { ResumeData, TemplateSettings } from './types';
import { techSampleResume, executiveSampleResume, creativeSampleResume } from './data/sampleData';
import { Navbar } from './components/Navbar';
import { FormEditor } from './components/FormEditor';
import { ResumePreview } from './components/ResumePreview';
import { AIImportModal } from './components/AIImportModal';
import { AIVariationsModal } from './components/AIVariationsModal';
import { QuickPasteImporter } from './components/QuickPasteImporter';
import { exportToPDF } from './utils/pdfExport';
import { exportToDocx } from './utils/docxExport';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [resume, setResume] = useState<ResumeData>(techSampleResume);
  const [settings, setSettings] = useState<TemplateSettings>({
    templateId: 'modern-executive',
    colorScheme: 'navy',
    fontFamily: 'plus-jakarta',
    showPhoto: true,
    fontSize: 'md',
    spacing: 'comfortable',
  });

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [isAIImportOpen, setIsAIImportOpen] = useState(false);
  const [isAIVariationsOpen, setIsAIVariationsOpen] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleExportPDF = async () => {
    setIsExporting(true);
    try {
      const filename = `${resume.personalInfo.fullName || 'Curriculo'}_Curriculo.pdf`;
      await exportToPDF('resume-preview-container', filename);
      showToast('Currículo em PDF gerado com sucesso! Arquivo pronto para envio.');
    } catch (err: any) {
      console.error(err);
      alert('Ocorreu um erro ao gerar o arquivo PDF. Tente novamente.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportDOCX = async () => {
    try {
      const filename = `${resume.personalInfo.fullName || 'Curriculo'}_Curriculo.docx`;
      await exportToDocx(resume, filename);
      showToast('Documento Word (.docx) criado com sucesso! Editável no Microsoft Word.');
    } catch (err: any) {
      console.error(err);
      alert('Erro ao criar o documento Word.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLoadSample = (type: 'tech' | 'executive' | 'creative') => {
    if (type === 'tech') {
      setResume(techSampleResume);
      setSettings((s) => ({ ...s, templateId: 'modern-executive', colorScheme: 'navy', fontFamily: 'plus-jakarta' }));
    } else if (type === 'executive') {
      setResume(executiveSampleResume);
      setSettings((s) => ({ ...s, templateId: 'corporate-classic', colorScheme: 'burgundy', fontFamily: 'cormorant' }));
    } else if (type === 'creative') {
      setResume(creativeSampleResume);
      setSettings((s) => ({ ...s, templateId: 'creative-bold', colorScheme: 'purple', fontFamily: 'syne' }));
    }
    showToast(`Exemplo do perfil preenchido com sucesso!`);
  };

  const handleQuickPasteComplete = (parsed: ResumeData, newSettings?: Partial<TemplateSettings>) => {
    setResume(parsed);
    if (newSettings) {
      setSettings((prev) => ({ ...prev, ...newSettings }));
    }
    showToast('Currículo processado e convertido em modelo moderno!');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-900 font-sans">
      {/* Navbar */}
      <Navbar
        onExportPDF={handleExportPDF}
        onExportDOCX={handleExportDOCX}
        onOpenAIImport={() => setIsAIImportOpen(true)}
        onOpenAIVariations={() => setIsAIVariationsOpen(true)}
        onLoadSample={handleLoadSample}
        onPrint={handlePrint}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isExporting={isExporting}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form Editor Column */}
        <div
          className={`lg:col-span-5 ${
            activeTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* Quick Paste Box right at top */}
          <QuickPasteImporter
            onImportComplete={handleQuickPasteComplete}
            currentSettings={settings}
          />

          <FormEditor
            resume={resume}
            onChangeResume={setResume}
            settings={settings}
            onChangeSettings={setSettings}
          />
        </div>

        {/* Right Live Preview Column */}
        <div
          className={`lg:col-span-7 ${
            activeTab === 'edit' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="sticky top-20">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Pré-visualização em Tempo Real
              </span>
              <span className="text-[11px] text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                Modelo: <strong className="text-slate-800">{settings.templateId}</strong>
              </span>
            </div>

            <ResumePreview resume={resume} settings={settings} onSettingsChange={setSettings} />
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 animate-in slide-in-from-bottom duration-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* AI Modals */}
      <AIImportModal
        isOpen={isAIImportOpen}
        onClose={() => setIsAIImportOpen(false)}
        onImportSuccess={(parsed) => {
          setResume(parsed);
          showToast('Currículo analisado e preenchido com IA com sucesso!');
        }}
      />

      <AIVariationsModal
        isOpen={isAIVariationsOpen}
        onClose={() => setIsAIVariationsOpen(false)}
        currentResume={resume}
        onApplyVariation={(updated) => {
          setResume(updated);
          showToast('Variação de currículo gerada e aplicada!');
        }}
      />
    </div>
  );
}
