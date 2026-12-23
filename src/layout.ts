/* Layout constants — every screen is authored on a 1440px canvas.
   Heights match the aspect ratios of the frames in the showcase board. */
export const NAV_H = 76

export const PAGE = {
  home: { design: 922, frame: { x: 14, y: 96, w: 513, h: 329 }, num: '01', label: 'HOME', active: 'Home' },
  about: { design: 1317, frame: { x: 531, y: 96, w: 360, h: 329 }, num: '02', label: 'ABOUT', active: 'About' },
  skills: { design: 916, frame: { x: 895, y: 96, w: 517, h: 329 }, num: '03', label: 'SKILLS', active: 'Skills' },
  services: { design: 743, frame: { x: 14, y: 428, w: 490, h: 253 }, num: '04', label: 'SERVICES', active: 'Skills' },
  projects: { design: 755, frame: { x: 508, y: 428, w: 483, h: 253 }, num: '05', label: 'PROJECTS', active: 'Projects' },
  casestudy: { design: 872, frame: { x: 995, y: 428, w: 417, h: 253 }, num: '06', label: 'CASE STUDY', active: 'Projects' },
  experience: { design: 743, frame: { x: 14, y: 684, w: 376, h: 194 }, num: '07', label: 'EXPERIENCE', active: 'Experience' },
  achievements: { design: 781, frame: { x: 394, y: 684, w: 358, h: 194 }, num: '08', label: 'ACHIEVEMENTS', active: 'Experience' },
  testimonials: { design: 852, frame: { x: 756, y: 684, w: 328, h: 194 }, num: '09', label: 'TESTIMONIALS', active: 'Home' },
  contact: { design: 862, frame: { x: 1088, y: 684, w: 324, h: 194 }, num: '10', label: 'CONTACT', active: 'Contact' },
  footer: { design: 105, frame: { x: 14, y: 881, w: 1398, h: 102 }, num: '11', label: 'FOOTER', active: '' },
} as const

export type PageKey = keyof typeof PAGE
