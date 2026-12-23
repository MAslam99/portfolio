export type ProjectId = 'coach' | 'pos'

export type Project = {
  id: ProjectId
  kind: 'coach' | 'pos'
  name: string
  short: string
  chip: string
  title: [string, string]
  summary: string
  problem: string
  solution: string
  role: string
  tags: string[]
  repo: string
}

const GH = 'https://github.com/MAslam99'

export const PROJECTS: Project[] = [
  {
    id: 'coach',
    kind: 'coach',
    name: 'AI-Driven Smart Coach Service Management System',
    short: 'Smart Coach System',
    chip: 'Final Year Project',
    title: ['AI-Driven Smart Coach', 'Service Management System'],
    summary:
      'An AI-driven, distributed platform digitising intercity bus booking, live GPS tracking and fleet analytics across Pakistan.',
    problem:
      'Intercity bus travel still depends on manual counters, with no real-time tracking or reliable arrival estimates for passengers.',
    solution:
      'A unified booking, live GPS and fleet-analytics system with AI ETA prediction (LSTM + Transformer) and Urdu / Roman-Urdu voice booking (Whisper + NLP).',
    role:
      'ETA model, Whisper voice pipeline and NLP, data processing and feature engineering, research and documentation.',
    tags: ['Final Year Project', 'AI / ML', 'React', 'Node.js', 'PostgreSQL'],
    repo: GH,
  },
  {
    id: 'pos',
    kind: 'pos',
    name: 'Point of Sale Desktop Application',
    short: 'Point of Sale App',
    chip: 'Desktop Application',
    title: ['Point of Sale', 'Desktop Application'],
    summary:
      'A desktop point-of-sale application for general stores — fast billing, inventory management and daily sales tracking in one place.',
    problem:
      'Small general stores often rely on paper registers or spreadsheets, which makes billing slow and stock counts easy to lose track of.',
    solution:
      'A single desktop application that brings fast billing, real-time inventory management and daily sales tracking together in one place.',
    role:
      'Designed and built the desktop application — billing flow, inventory management, sales tracking and the user interface.',
    tags: ['Desktop Application', 'Billing', 'Inventory', 'Sales Tracking'],
    repo: GH,
  },
]

/* Lets the Projects cards open the matching case study in the CaseStudy section. */
export const CASE_STUDY_EVENT = 'open-case-study'

export function openCaseStudy(id: ProjectId) {
  window.dispatchEvent(new CustomEvent<ProjectId>(CASE_STUDY_EVENT, { detail: id }))
}
