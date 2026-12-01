import fs from 'node:fs';
import path from 'node:path';

function buildPdf() {
  const content = [];
  
  // Helper to escape PDF strings
  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  // Stream operations
  const ops = [];

  // Top header - Name
  ops.push('0 0 0 rg'); // Black text
  ops.push('BT /F2 20 Tf 50 745 Td (' + esc('V. MATHAN RAJ') + ') Tj ET');
  
  // Contact details
  ops.push('0.3 0.3 0.3 rg');
  ops.push('BT /F1 10 Tf 50 730 Td (' + esc('Madurai, Tamil Nadu, India  |  mathanraj9351@gmail.com  |  +91 8056737447') + ') Tj ET');
  
  // Top horizontal rule
  ops.push('0.2 0.2 0.2 RG 1.5 w 50 720 m 562 720 l S');

  let y = 705;

  function addSection(title) {
    ops.push('0 0 0 rg');
    ops.push(`BT /F2 12 Tf 50 ${y} Td (` + esc(title) + `) Tj ET`);
    y -= 4;
    ops.push(`0.7 0.7 0.7 RG 0.5 w 50 ${y} m 562 ${y} l S`);
    y -= 14;
  }

  function addParagraph(text, font = '/F1', size = 9.5, leading = 13, indent = 50, color = '0.15 0.15 0.15 rg') {
    ops.push(color);
    const words = text.split(' ');
    let line = '';
    const maxChars = 92;
    for (const w of words) {
      if ((line + ' ' + w).trim().length > maxChars) {
        ops.push(`BT ${font} ${size} Tf ${indent} ${y} Td (` + esc(line.trim()) + `) Tj ET`);
        y -= leading;
        line = w + ' ';
      } else {
        line += w + ' ';
      }
    }
    if (line.trim()) {
      ops.push(`BT ${font} ${size} Tf ${indent} ${y} Td (` + esc(line.trim()) + `) Tj ET`);
      y -= leading;
    }
  }

  // CAREER OBJECTIVE
  addSection('CAREER OBJECTIVE');
  addParagraph(
    'B.Sc Computer Science graduate with hands-on internship experience in UI/UX design and project experience building AI-powered applications using Python, SQL, and MongoDB. Skilled in manual testing, troubleshooting, and problem-solving, with strong communication and team-collaboration abilities. Seeking to join Zoho as a Technical Support Engineer, applying strong technical fundamentals, analytical thinking, and customer-focused communication to resolve issues efficiently and deliver a great customer experience.',
    '/F1', 9, 12, 50
  );
  y -= 4;

  // TECHNICAL SKILLS
  addSection('TECHNICAL SKILLS');
  const skills = [
    ['Programming Languages:', 'Python'],
    ['Web Technologies:', 'HTML, CSS'],
    ['Databases:', 'SQL, MongoDB'],
    ['Testing:', 'Manual Testing, Test Case Design, Bug Reporting'],
    ['Design Tools:', 'Figma, UI/UX Design Fundamentals'],
    ['Development Tools:', 'VS Code, Git'],
    ['Soft Skills:', 'Communication, Problem Solving, Critical Thinking, Team Collaboration']
  ];
  for (const [k, v] of skills) {
    ops.push('0 0 0 rg');
    ops.push(`BT /F2 9 Tf 50 ${y} Td (` + esc(k) + `) Tj ET`);
    ops.push('0.2 0.2 0.2 rg');
    ops.push(`BT /F1 9 Tf 165 ${y} Td (` + esc(v) + `) Tj ET`);
    y -= 13;
  }
  y -= 4;

  // PROJECTS
  addSection('PROJECTS');
  ops.push('0 0 0 rg');
  ops.push(`BT /F2 10.5 Tf 50 ${y} Td (` + esc('College Admission Assistant Chatbot Using AI') + `) Tj ET`);
  y -= 13;
  ops.push('0.3 0.3 0.3 rg');
  ops.push(`BT /F3 9 Tf 50 ${y} Td (` + esc('Technologies: Python, Streamlit, Google Gemini API, MongoDB') + `) Tj ET`);
  y -= 13;
  addParagraph('• Built an AI-powered chatbot that automates college admission queries, delivering instant responses on courses, eligibility, fees, and procedures.', '/F1', 9, 12, 60);
  addParagraph('• Implemented NLP for intent recognition and context-aware responses, with MongoDB integration to securely store course data and chat history.', '/F1', 9, 12, 60);
  addParagraph('• Developed an admin dashboard for analytics and course management.', '/F1', 9, 12, 60);
  y -= 4;

  // INTERNSHIP EXPERIENCE
  addSection('INTERNSHIP EXPERIENCE');
  ops.push('0 0 0 rg');
  ops.push(`BT /F2 10.5 Tf 50 ${y} Td (` + esc('UI/UX Design Intern') + `) Tj ET`);
  ops.push(`BT /F1 10.5 Tf 175 ${y} Td (` + esc('|   JESTECH') + `) Tj ET`);
  y -= 14;
  addParagraph('• Designed wireframes and interactive, user-friendly prototypes using Figma.', '/F1', 9, 12, 60);
  addParagraph('• Conducted user research and usability testing, and developed responsive layouts following modern UI/UX principles.', '/F1', 9, 12, 60);
  addParagraph('• Collaborated with mentors to refine designs based on feedback, gaining hands-on exposure to real-world UI/UX workflows.', '/F1', 9, 12, 60);
  y -= 4;

  // EDUCATION
  addSection('EDUCATION');
  ops.push('0 0 0 rg');
  ops.push(`BT /F2 9.5 Tf 50 ${y} Td (` + esc('Bachelor of Science - Computer Science') + `) Tj ET`);
  ops.push('0.2 0.2 0.2 rg');
  ops.push(`BT /F1 9.5 Tf 250 ${y} Td (` + esc('|   NMSSVN College, Madurai') + `) Tj ET`);
  ops.push(`BT /F2 9.5 Tf 475 ${y} Td (` + esc('Completed 2026') + `) Tj ET`);
  y -= 12;
  ops.push(`BT /F1 9 Tf 65 ${y} Td (` + esc('CGPA: 6.9 / 10') + `) Tj ET`);
  y -= 14;

  ops.push('0 0 0 rg');
  ops.push(`BT /F2 9.5 Tf 50 ${y} Td (` + esc('Higher Secondary Certificate (HSC)') + `) Tj ET`);
  ops.push('0.2 0.2 0.2 rg');
  ops.push(`BT /F1 9.5 Tf 250 ${y} Td (` + esc('|   P.N.U.A.P.T. Dorairaj HSS') + `) Tj ET`);
  ops.push(`BT /F2 9.5 Tf 530 ${y} Td (` + esc('2023') + `) Tj ET`);
  y -= 12;
  ops.push(`BT /F1 9 Tf 65 ${y} Td (` + esc('Percentage: 54.5%') + `) Tj ET`);
  y -= 6;

  // LANGUAGES
  addSection('LANGUAGES');
  ops.push('0.2 0.2 0.2 rg');
  ops.push(`BT /F1 9.5 Tf 50 ${y} Td (` + esc('Tamil, English') + `) Tj ET`);

  const streamData = ops.join('\n');
  const streamLen = Buffer.byteLength(streamData, 'utf-8');

  const pdf = `%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj
2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 612 792]
  /Contents 4 0 R
  /Resources <<
    /Font <<
      /F1 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
      /F2 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>
      /F3 << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>
    >>
  >>
>>
endobj
4 0 obj
<<
  /Length ${streamLen}
>>
stream
${streamData}
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000350 00000 n 
trailer
<<
  /Size 5
  /Root 1 0 R
>>
startxref
${420 + streamLen}
%%EOF`;

  return pdf;
}

const pdfContent = buildPdf();
fs.writeFileSync('public/resume.pdf', pdfContent, 'binary');
fs.writeFileSync('dist/resume.pdf', pdfContent, 'binary');
console.log('Successfully generated public/resume.pdf and dist/resume.pdf');
