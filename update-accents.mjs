import fs from 'node:fs';

// 1. Update RecruiterSection.astro
let recruiter = fs.readFileSync('src/components/sections/home/RecruiterSection.astro', 'utf8');
recruiter = recruiter.replace(
  'border-2 border-white bg-transparent text-white hover:bg-white hover:text-black uppercase tracking-wider transition-all flex items-center gap-2',
  'font-grunge text-22 px-7 py-3 border-2 border-white bg-transparent text-white hover-bg-accent uppercase tracking-wider transition-all flex items-center gap-2'
);
recruiter = recruiter.replace(
  'border-2 border-white bg-white text-black hover:bg-transparent hover:text-white uppercase tracking-wider transition-all flex items-center gap-2',
  'font-grunge text-22 px-7 py-3 border-2 bg-accent uppercase tracking-wider transition-all flex items-center gap-2 shadow-accent hover:opacity-90'
);
recruiter = recruiter.replace(
  'hover:border-white hover:text-white uppercase tracking-wider transition-all',
  'hover-border-accent hover-text-accent uppercase tracking-wider transition-all'
);
fs.writeFileSync('src/components/sections/home/RecruiterSection.astro', recruiter, 'utf8');

// 2. Update Footer.astro
let footer = fs.readFileSync('src/components/global/Footer.astro', 'utf8');
footer = footer.replace(/bg-emerald-400/g, 'bg-accent');
fs.writeFileSync('src/components/global/Footer.astro', footer, 'utf8');

// 3. Update Link.astro
let link = fs.readFileSync('src/components/elements/Link.astro', 'utf8');
link = link.replace(
  '"button-primary": "font-grunge px-6 py-2.5 border-2 border-accent-blue bg-accent-blue text-base-900 hover:bg-transparent hover:text-accent-blue text-22 uppercase tracking-wider glow-blue active:scale-95"',
  '"button-primary": "font-grunge px-6 py-2.5 border-2 border-accent bg-accent text-accent-contrast uppercase tracking-wider shadow-accent active:scale-95 hover:opacity-90"'
);
fs.writeFileSync('src/components/elements/Link.astro', link, 'utf8');

console.log('Successfully updated component accents!');
