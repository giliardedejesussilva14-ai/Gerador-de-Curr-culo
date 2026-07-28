import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  Table,
  TableRow,
  TableCell,
  WidthType,
} from 'docx';
import { ResumeData } from '../types';

export async function exportToDocx(resume: ResumeData, filename: string): Promise<void> {
  const { personalInfo, experience, education, skills, languages, certifications, projects } = resume;

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720, // 0.5 inch
              bottom: 720,
              left: 720,
              right: 720,
            },
          },
        },
        children: [
          // Header: Name
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: personalInfo.fullName.toUpperCase(),
                bold: true,
                size: 32, // 16pt
                font: 'Arial',
                color: '1A202C',
              }),
            ],
          }),

          // Headline
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: personalInfo.headline,
                bold: true,
                size: 24, // 12pt
                font: 'Arial',
                color: '2B6CB0',
              }),
            ],
          }),

          // Contact Row
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: [
                  personalInfo.email,
                  personalInfo.phone,
                  personalInfo.location,
                  personalInfo.linkedin,
                  personalInfo.website,
                ]
                  .filter(Boolean)
                  .join('  |  '),
                size: 18, // 9pt
                font: 'Arial',
                color: '4A5568',
              }),
            ],
          }),

          // Divider
          new Paragraph({
            border: {
              bottom: { style: BorderStyle.SINGLE, size: 6, color: 'CBD5E0' },
            },
            spacing: { after: 240 },
          }),

          // RESUMO PROFISSIONAL
          ...(personalInfo.summary
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 180, after: 120 },
                  children: [
                    new TextRun({
                      text: 'RESUMO PROFISSIONAL',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { after: 240 },
                  children: [
                    new TextRun({
                      text: personalInfo.summary,
                      size: 20,
                      font: 'Arial',
                      color: '2D3748',
                    }),
                  ],
                }),
              ]
            : []),

          // EXPERIÊNCIA PROFISSIONAL
          ...(experience.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 200, after: 120 },
                  children: [
                    new TextRun({
                      text: 'EXPERIÊNCIA PROFISSIONAL',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                ...experience.flatMap((exp) => [
                  new Paragraph({
                    spacing: { before: 120, after: 40 },
                    children: [
                      new TextRun({
                        text: exp.position,
                        bold: true,
                        size: 20,
                        font: 'Arial',
                        color: '1A202C',
                      }),
                      new TextRun({
                        text: `  —  ${exp.company}${exp.location ? ` (${exp.location})` : ''}`,
                        bold: true,
                        size: 20,
                        font: 'Arial',
                        color: '4A5568',
                      }),
                      new TextRun({
                        text: `\t${exp.startDate} – ${exp.isCurrent ? 'Presente' : exp.endDate}`,
                        size: 18,
                        font: 'Arial',
                        color: '718096',
                      }),
                    ],
                  }),
                  ...exp.description
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean)
                    .map(
                      (line) =>
                        new Paragraph({
                          bullet: { level: 0 },
                          spacing: { after: 40 },
                          children: [
                            new TextRun({
                              text: line.replace(/^[•\-\*]\s*/, ''),
                              size: 19,
                              font: 'Arial',
                              color: '2D3748',
                            }),
                          ],
                        })
                    ),
                ]),
              ]
            : []),

          // EDUCAÇÃO / FORMAÇÃO
          ...(education.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 240, after: 120 },
                  children: [
                    new TextRun({
                      text: 'FORMAÇÃO ACADÊMICA',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                ...education.map(
                  (edu) =>
                    new Paragraph({
                      spacing: { after: 100 },
                      children: [
                        new TextRun({
                          text: edu.degree,
                          bold: true,
                          size: 20,
                          font: 'Arial',
                          color: '1A202C',
                        }),
                        new TextRun({
                          text: ` | ${edu.institution}`,
                          size: 20,
                          font: 'Arial',
                          color: '4A5568',
                        }),
                        ...(edu.endDate
                          ? [
                              new TextRun({
                                text: ` (${edu.startDate ? `${edu.startDate} - ` : ''}${edu.endDate})`,
                                size: 18,
                                font: 'Arial',
                                color: '718096',
                              }),
                            ]
                          : []),
                        ...(edu.description
                          ? [
                              new TextRun({
                                text: `\n${edu.description}`,
                                size: 18,
                                font: 'Arial',
                                color: '4A5568',
                              }),
                            ]
                          : []),
                      ],
                    })
                ),
              ]
            : []),

          // HABILIDADES
          ...(skills.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 240, after: 120 },
                  children: [
                    new TextRun({
                      text: 'HABILIDADES & COMPETÊNCIAS',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { after: 160 },
                  children: [
                    new TextRun({
                      text: skills.map((s) => s.name + (s.level ? ` (${s.level})` : '')).join('  •  '),
                      size: 19,
                      font: 'Arial',
                      color: '2D3748',
                    }),
                  ],
                }),
              ]
            : []),

          // IDIOMAS
          ...(languages.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 200, after: 120 },
                  children: [
                    new TextRun({
                      text: 'IDIOMAS',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                new Paragraph({
                  spacing: { after: 160 },
                  children: [
                    new TextRun({
                      text: languages.map((l) => `${l.name}: ${l.fluency}`).join('   |   '),
                      size: 19,
                      font: 'Arial',
                      color: '2D3748',
                    }),
                  ],
                }),
              ]
            : []),

          // CERTIFICAÇÕES
          ...(certifications.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  spacing: { before: 200, after: 120 },
                  children: [
                    new TextRun({
                      text: 'CERTIFICAÇÕES',
                      bold: true,
                      size: 22,
                      font: 'Arial',
                      color: '2B6CB0',
                    }),
                  ],
                }),
                ...certifications.map(
                  (cert) =>
                    new Paragraph({
                      spacing: { after: 80 },
                      children: [
                        new TextRun({
                          text: `• ${cert.title}`,
                          bold: true,
                          size: 19,
                          font: 'Arial',
                        }),
                        new TextRun({
                          text: ` — ${cert.issuer}${cert.date ? ` (${cert.date})` : ''}`,
                          size: 19,
                          font: 'Arial',
                          color: '4A5568',
                        }),
                      ],
                    })
                ),
              ]
            : []),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.docx') ? filename : `${filename}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
