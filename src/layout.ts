/* Layout constants — every screen is authored on a 1440px canvas.
   Heights match the aspect ratios of the frames in the showcase board. */
export const NAV_H = 76

export const PAGE = {
  home: { design: 922, frame: { x: 14, y: 96, w: 586, h: 375 }, num: '01', label: 'HOME', active: 'Home' },
  about: { design: 1317, frame: { x: 604, y: 96, w: 410, h: 375 }, num: '02', label: 'ABOUT', active: 'About' },
  skills: { design: 1371, frame: { x: 1018, y: 96, w: 394, h: 375 }, num: '03', label: 'SKILLS', active: 'Skills' },
  services: { design: 743, frame: { x: 14, y: 474, w: 490, h: 253 }, num: '04', label: 'SERVICES', active: 'Skills' },
  projects: { design: 755, frame: { x: 508, y: 474, w: 482, h: 253 }, num: '05', label: 'PROJECTS', active: 'Projects' },
  casestudy: { design: 872, frame: { x: 994, y: 474, w: 418, h: 253 }, num: '06', label: 'CASE STUDY', active: 'Projects' },
  experience: { design: 743, frame: { x: 14, y: 731, w: 376, h: 191 }, num: '07', label: 'EXPERIENCE', active: 'Experience' },
  achievements: { design: 781, frame: { x: 394, y: 731, w: 358, h: 191 }, num: '08', label: 'ACHIEVEMENTS', active: 'Experience' },
  testimonials: { design: 852, frame: { x: 756, y: 731, w: 328, h: 191 }, num: '09', label: 'TESTIMONIALS', active: 'Home' },
  contact: { design: 862, frame: { x: 1088, y: 731, w: 324, h: 191 }, num: '10', label: 'CONTACT', active: 'Contact' },
  footer: { design: 105, frame: { x: 14, y: 921, w: 1398, h: 97 }, num: '11', label: 'FOOTER', active: '' },
} as const

export type PageKey = keyof typeof PAGE
