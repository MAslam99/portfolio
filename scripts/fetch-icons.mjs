import { writeFileSync } from 'node:fs'

const ICONS = {
  react: ['React', '#61DAFB'],
  nodedotjs: ['Node.js', '#5FA04E'],
  nextdotjs: ['Next.js', '#FFFFFF'],
  html5: ['HTML5', '#E34F26'],
  tailwindcss: ['Tailwind CSS', '#06B6D4'],
  express: ['Express', '#FFFFFF'],
  mongodb: ['MongoDB', '#47A248'],
  mysql: ['MySQL', '#4479A1'],
  postgresql: ['PostgreSQL', '#4169E1'],
  python: ['Python', '#3776AB'],
  javascript: ['JavaScript', '#F7DF1E'],
  git: ['Git', '#F05032'],
  docker: ['Docker', '#2496ED'],
  visualstudiocode: ['VS Code', '#007ACC'],
  figma: ['Figma', '#F24E1E'],
  github: ['GitHub', '#E6EDF3'],
  linkedin: ['LinkedIn', '#0A66C2'],
  x: ['X', '#E6EDF3'],
  youtube: ['YouTube', '#FF0000'],
  google: ['Google', '#4285F4'],
  meta: ['Meta', '#0668E1'],
  coursera: ['Coursera', '#0056D2'],
  firebase: ['Firebase', '#FFCA28'],
  vercel: ['Vercel', '#FFFFFF'],
  googlecloud: ['Google Cloud', '#4285F4'],
  c: ['C', '#A8B9CC'],
  cplusplus: ['C++', '#00599C'],
  dotnet: ['.NET', '#512BD4'],
  linux: ['Linux', '#FCC624'],
  npm: ['npm', '#CB3837'],
  postman: ['Postman', '#FF6C37'],
}

const out = []
for (const [slug, [label, color]] of Object.entries(ICONS)) {
  const res = await fetch(`https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${slug}.svg`)
  if (!res.ok) {
    console.log(`skip ${slug} (${res.status})`)
    continue
  }
  const svg = await res.text()
  const paths = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)].map((m) => m[1])
  if (!paths.length) {
    console.log(`no path for ${slug}`)
    continue
  }
  out.push(`  ${JSON.stringify(slug)}: { label: ${JSON.stringify(label)}, color: ${JSON.stringify(color)}, d: ${JSON.stringify(paths.join(' '))} },`)
}

const file = `/* Generated from simple-icons (CC0). Run scripts/fetch-icons.mjs to refresh. */
export type TechIcon = { label: string; color: string; d: string }

export const TECH: Record<string, TechIcon> = {
${out.join('\n')}
}
`
writeFileSync(new URL('../src/techIcons.ts', import.meta.url), file)
console.log(`wrote ${out.length} icons`)
