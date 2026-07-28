import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Server-side Gemini client initialization
const getAIClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment variables.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// --- API ENDPOINTS ---

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 1. Parse raw text (unstructured CV/LinkedIn) into structured JSON
app.post('/api/ai/parse-raw', async (req, res) => {
  try {
    const { rawText } = req.body;
    if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
      return res.status(400).json({ error: 'Texto para análise é obrigatório.' });
    }

    const ai = getAIClient();
    const systemInstruction = `Você é um especialista sênior em RH e recrutamento internacional.
Sua tarefa é analisar o texto bruto fornecido (que pode ser um currículo antigo, perfil do LinkedIn, biografia ou anotações) e extrair os dados organizados no formato JSON exato especificado.
Certifique-se de formatar todas as saídas em Português limpo e profissional, corrigindo erros gramaticais e organizando as descrições de experiências em tópicos claros e de alto impacto.`;

    const prompt = `Analise o texto a seguir e extraia as informações estruturadas para o currículo:

TEXTO BRUTO:
"""
${rawText}
"""`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            personalInfo: {
              type: Type.OBJECT,
              properties: {
                fullName: { type: Type.STRING },
                headline: { type: Type.STRING, description: 'Cargo ou título profissional principal' },
                email: { type: Type.STRING },
                phone: { type: Type.STRING },
                location: { type: Type.STRING, description: 'Cidade, Estado / País' },
                linkedin: { type: Type.STRING },
                website: { type: Type.STRING },
                summary: { type: Type.STRING, description: 'Resumo ou perfil profissional atrativo de 3-4 frases' },
              },
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  position: { type: Type.STRING },
                  company: { type: Type.STRING },
                  location: { type: Type.STRING },
                  startDate: { type: Type.STRING, description: 'Ex: Jan 2021' },
                  endDate: { type: Type.STRING, description: 'Ex: Presente ou Mar 2023' },
                  isCurrent: { type: Type.BOOLEAN },
                  description: { type: Type.STRING, description: 'Tópicos das realizações e responsabilidades separados por quebra de linha' },
                },
              },
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  degree: { type: Type.STRING, description: 'Ex: Bacharelado em Ciência da Computação' },
                  institution: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
              },
            },
            skills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING, description: 'Técnica, Interpessoal, Ferramentas ou Idiomas' },
                  level: { type: Type.STRING, description: 'Iniciante, Intermediário, Avançado ou Especialista' },
                },
              },
            },
            languages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  fluency: { type: Type.STRING, description: 'Nativo, Fluente, Avançado, Intermediário, Básico' },
                },
              },
            },
            certifications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  date: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    if (!response.text) {
      throw new Error('A IA não retornou uma resposta válida.');
    }

    const parsedData = JSON.parse(response.text);
    return res.json({ success: true, data: parsedData });
  } catch (err: any) {
    console.error('Erro ao analisar texto com IA:', err);
    return res.status(500).json({ error: err.message || 'Falha ao processar texto com Inteligência Artificial.' });
  }
});

// 2. Optimize single bullet point or description
app.post('/api/ai/optimize-bullet', async (req, res) => {
  try {
    const { text, jobTitle, targetRole } = req.body;
    if (!text) {
      return res.status(400).json({ error: 'Texto para otimização é obrigatório.' });
    }

    const ai = getAIClient();
    const prompt = `Atue como um especialista de RH sênior. Reescreva a seguinte frase de um currículo para torná-la extremamente profissional, usando verbos de ação fortes, resultados quantificáveis (se aplicável) e linguagem corporativa moderna.

Cargo Atual: ${jobTitle || 'Profissional'}
Cargo Alvo: ${targetRole || 'Geral'}
Texto Original: "${text}"

Retorne 3 variações aprimoradas em JSON no formato:
{ "variations": ["Otimização 1", "Otimização 2", "Otimização 3"] }`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, variations: parsed.variations || [response.text] });
  } catch (err: any) {
    console.error('Erro ao otimizar texto:', err);
    return res.status(500).json({ error: err.message || 'Erro ao otimizar texto com IA.' });
  }
});

// 3. Generate professional summary
app.post('/api/ai/generate-summary', async (req, res) => {
  try {
    const { headline, skills, yearsOfExperience, targetRole } = req.body;

    const ai = getAIClient();
    const prompt = `Crie 3 opções de Resumo Profissional atrativos e perspicazes em Português para um currículo.
Cargo/Título: ${headline || 'Profissional'}
Cargo Alvo: ${targetRole || headline || 'Mercado Corporativo'}
Anos de Experiência / Nível: ${yearsOfExperience || 'Experiente'}
Principais Habilidades: ${skills ? skills.join(', ') : 'Resolução de problemas, liderança, gestão'}

Retorne em formato JSON:
{ "summaries": ["Resumo 1 (Foco em Resultados)", "Resumo 2 (Foco em Liderança e Inovação)", "Resumo 3 (Foco Direto e Conciso)"] }`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, summaries: parsed.summaries || [] });
  } catch (err: any) {
    console.error('Erro ao gerar resumo:', err);
    return res.status(500).json({ error: err.message || 'Erro ao gerar resumo profissional.' });
  }
});

// 4. Generate AI CV variations (Executive, Tech, Creative, ATS, English, Spanish)
app.post('/api/ai/generate-variation', async (req, res) => {
  try {
    const { currentResume, variationType } = req.body;
    if (!currentResume) {
      return res.status(400).json({ error: 'Dados do currículo são obrigatórios.' });
    }

    const ai = getAIClient();
    let instructionPrompt = '';

    switch (variationType) {
      case 'executive':
        instructionPrompt = 'Reescreva e eleve o tom do currículo para focar em Liderança Executiva, visão estratégica, gestão de equipes, ROI e KPIs de alto nível.';
        break;
      case 'tech':
        instructionPrompt = 'Reescreva o currículo enfatizando competências técnicas, metodologias ágeis, ferramentas modernas, resolução de problemas complexos e arquitetura.';
        break;
      case 'creative':
        instructionPrompt = 'Reescreva o currículo trazendo um tom dinâmico, orientado a projetos impactantes, inovação, design thinking e narrativa de marcas.';
        break;
      case 'ats':
        instructionPrompt = 'Otimize o currículo rigorosamente para sistemas ATS (Applicant Tracking Systems): use termos chave padrão da indústria, descrições claras com métricas e eliminações de ambiguidades.';
        break;
      case 'translate_en':
        instructionPrompt = 'Traduz todo o conteúdo do currículo com perfeição técnica e idiomatismo corporativo para o Inglês (English US/UK).';
        break;
      case 'translate_es':
        instructionPrompt = 'Traduz todo o conteúdo do currículo com perfeição técnica e idiomatismo corporativo para o Espanhol (Español Profeshional).';
        break;
      default:
        instructionPrompt = 'Aprimore a clareza, impacto das palavras de ação e concordância do currículo fornecido.';
    }

    const prompt = `${instructionPrompt}
Mantenha a estrutura dos dados intacta e apenas atualize os textos para refletir essa variação.

DADOS ATUAIS DO CURRÍCULO:
${JSON.stringify(currentResume, null, 2)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            personalInfo: {
              type: Type.OBJECT,
              properties: {
                fullName: { type: Type.STRING },
                headline: { type: Type.STRING },
                email: { type: Type.STRING },
                phone: { type: Type.STRING },
                location: { type: Type.STRING },
                linkedin: { type: Type.STRING },
                website: { type: Type.STRING },
                summary: { type: Type.STRING },
              },
            },
            experience: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  position: { type: Type.STRING },
                  company: { type: Type.STRING },
                  location: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  isCurrent: { type: Type.BOOLEAN },
                  description: { type: Type.STRING },
                },
              },
            },
            education: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  degree: { type: Type.STRING },
                  institution: { type: Type.STRING },
                  startDate: { type: Type.STRING },
                  endDate: { type: Type.STRING },
                  description: { type: Type.STRING },
                },
              },
            },
            skills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  level: { type: Type.STRING },
                },
              },
            },
            languages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  fluency: { type: Type.STRING },
                },
              },
            },
            certifications: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  issuer: { type: Type.STRING },
                  date: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsed });
  } catch (err: any) {
    console.error('Erro ao gerar variação:', err);
    return res.status(500).json({ error: err.message || 'Erro ao gerar variação do currículo com IA.' });
  }
});

// --- VITE MIDDLEWARE / PRODUCTION STATIC ---
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`>>> Servidor Gerador de Currículo rodando na porta ${PORT} <<<`);
  });
}

start();
