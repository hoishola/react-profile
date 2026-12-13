import inkChronLogo from '../assets/projects/inkchron-logo.webp';
import inkChronPreview from '../assets/projects/inkchron-workspace-preview.webp';
import inkChronScreenshot from '../assets/projects/inkchron-workspace.webp';
import just5LogoDark from '../assets/projects/just5-logo-dark.svg';
import just5LogoLight from '../assets/projects/just5-logo-light.svg';
import just5Preview from '../assets/projects/just5-dashboard-preview.webp';
import just5Screenshot from '../assets/projects/just5-dashboard.webp';

export const selectedWork = [
  {
    id: 'inkchron',
    title: 'InkChron',
    description: 'Timestamped note-taking application',
    logo: { light: inkChronLogo },
    screenshot: {
      preview: inkChronPreview,
      full: inkChronScreenshot,
      width: 3328,
      height: 2056,
      alt: 'InkChron in dark mode with notebook navigation, a note list and a timestamped Lisbon travel journal.',
    },
    website: 'https://inkchron.app',
    overview: 'InkChron is a local-first workspace for journals, technical notes and ideas. It runs in the browser and as a Mac desktop app.',
    features: [
      'Timestamped journal entries',
      'Writing history with Time Travel and Replay',
      'Code notes with syntax highlighting',
      'Notebooks, nested pages, tags and search',
      'Markdown export and workspace backups',
    ],
    stack: ['React', 'Electron', 'IndexedDB'],
  },
  {
    id: 'just5',
    title: 'Just5',
    description: 'Trading journal and performance analytics',
    logo: { light: just5LogoLight, dark: just5LogoDark },
    screenshot: {
      preview: just5Preview,
      full: just5Screenshot,
      width: 3328,
      height: 2056,
      alt: 'Just5 dashboard in dark mode showing trading metrics, cumulative profit and loss, drawdown and daily results.',
    },
    overview: 'Just5 is a local-first futures trading journal for recording trades, reviewing performance and refining trading setups. The dashboard preview uses simulated trading data.',
    features: [
      'Trade logging with partial fills, fees and screenshots',
      'Performance dashboards, reports and a trading calendar',
      'Daily journal and trading model review checklists',
      'NinjaTrader 8 CSV import and portable backups',
      'Installable web app with offline access',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'IndexedDB', 'Supabase'],
  },
];

export function projectPath(id) {
  return `/projects/${id}`;
}

export const styleMate = {
  title: 'StyleMate',
  description: 'A wardrobe organizer and outfit builder.',
  stack: ['React', 'Vite', 'CSS Modules'],
  github: 'https://github.com/hoishola/StyleMate',
  live: 'https://stylemate-topaz.vercel.app',
};
