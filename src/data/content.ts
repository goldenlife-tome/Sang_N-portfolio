import projectsJson from '../../Sang-N-Portfolio-V2/content/projects.json'
import expertiseJson from '../../Sang-N-Portfolio-V2/content/expertise.json'
import siteMapJson from '../../Sang-N-Portfolio-V2/content/site-map.json'
import type { CaseBlock, CaseSection, CaseStudy, ExpertiseData, Project, SiteMap } from './types'

export const projects = (projectsJson.projects as Project[]).slice()
export const expertise = expertiseJson as unknown as ExpertiseData
export const siteMap = siteMapJson as unknown as SiteMap

export const featuredProjects = projects
  .filter((p) => p.featuredOrder !== null)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))

export function findProjectByRoute(route: string): Project | undefined {
  return projects.find((p) => p.route === route)
}

export function getNeighbors(project: Project): { prev: Project; next: Project } {
  const idx = projects.findIndex((p) => p.id === project.id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  return { prev, next }
}


const SECTION_LABELS: Record<string, string> = {
  'PROJECT CARD SUMMARY': 'Project summary',
  OVERVIEW: 'Overview',
  'PROJECT OVERVIEW': 'Project overview',
  'BUSINESS CHALLENGE': 'Business challenge',
  SOLUTION: 'Solution',
  'SOLUTION APPROACH': 'Solution approach',
  'KEY FUNCTIONAL CAPABILITIES': 'Key functional capabilities',
  'CONCEPTUAL TECHNICAL ARCHITECTURE': 'Conceptual technical architecture',
  'ENGINEERING PERSPECTIVE': 'Engineering perspective',
  'REPORTED PROJECT OUTCOMES': 'Reported project outcomes',
  'REPORTED OUTCOME': 'Reported outcome',
  'BUSINESS VALUE': 'Business value',
  'MY ROLE AND CONTRIBUTIONS': 'My role and contributions',
  'VISUAL ASSET CAPTIONS': 'Visual asset captions',
  'SUPPLIED PUBLIC REFERENCES': 'Supplied public references',
}

function caseBlocks(lines: string[]): CaseBlock[] {
  const blocks: CaseBlock[] = []
  let bullets: string[] = []
  let numbered: string[] = []
  let paragraph: string[] = []

  const flush = () => {
    if (bullets.length) {
      blocks.push({ kind: 'bullets', items: bullets })
      bullets = []
    }
    if (numbered.length) {
      blocks.push({ kind: 'numbered', items: numbered })
      numbered = []
    }
    if (paragraph.length) {
      blocks.push({ kind: 'paragraph', text: paragraph.join(' ') })
      paragraph = []
    }
  }

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) {
      flush()
      continue
    }
    const bullet = line.match(/^[-•]\s+(.*)$/)
    if (bullet) {
      if (paragraph.length) flush()
      bullets.push(bullet[1])
      continue
    }
    const numberedItem = line.match(/^(\d+)\.\s+(.*)$/)
    if (numberedItem) {
      if (paragraph.length) flush()
      numbered.push(numberedItem[2])
      continue
    }
    if (bullets.length || numbered.length) flush()
    paragraph.push(line)
  }
  flush()
  return blocks
}

// Case study files share a fixed structure: title, subtitle, Evidence/Category/
// Company/Client/Technologies header lines, then ALL-CAPS section headings.
export function parseCaseStudy(id: string, text: string): CaseStudy {
  const lines = text.split(/\r?\n/)
  const title = (lines.shift() ?? '').trim()
  const subtitle = (lines.shift() ?? '').trim()

  let evidenceLine = ''
  let category = ''
  let company: string | null = null
  let client: string | null = null

  const sections: CaseSection[] = []
  let current: CaseSection | null = null
  let inRefs = false

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue

    if (line.startsWith('Evidence:')) {
      evidenceLine = line.replace(/^Evidence:\s*/, '')
      continue
    }
    if (line.startsWith('Category:')) {
      category = line.replace(/^Category:\s*/, '')
      continue
    }
    if (line.startsWith('Company:')) {
      company = line.replace(/^Company:\s*/, '') || null
      continue
    }
    if (line.startsWith('Client')) {
      client = line.replace(/^Client[^:]*:\s*/, '') || null
      continue
    }
    if (line.startsWith('Technologies:')) continue

    if (line.startsWith('http://') || line.startsWith('https://')) {
      inRefs = true
      const context = sections[sections.length - 1]
      sections[sections.length - 1] = {
        ...context,
        bullets: [...context.bullets, line],
      }
      continue
    }
    if (inRefs && line.startsWith('Source context:')) {
      const last = sections[sections.length - 1]
      last.bullets[last.bullets.length - 1] =
        `${last.bullets[last.bullets.length - 1]} — ${line.replace('Source context: ', '')}`
      continue
    }

    const isHeading = /^[A-Z][A-Z0-9 &/(),'.\-—]+$/.test(line) && line === line.toUpperCase() && line.length > 3
    if (isHeading) {
      if (line === 'VISUAL ASSET CAPTIONS') break
      current = { heading: SECTION_LABELS[line] ?? titleCase(line), paragraphs: [], bullets: [], numbered: [] }
      sections.push(current)
      continue
    }

    if (!current) {
      current = { heading: 'Overview', paragraphs: [], bullets: [], numbered: [] }
      sections.push(current)
    }
    const blocks = caseBlocks([line])
    for (const block of blocks) {
      if (block.kind === 'bullets') current.bullets.push(...block.items)
      else if (block.kind === 'numbered') current.numbered.push(...block.items)
      else current.paragraphs.push(block.text)
    }
  }

  return {
    id,
    title,
    subtitle,
    evidenceLine,
    category,
    company,
    client,
    sections: sections.filter((s) => s.paragraphs.length || s.bullets.length || s.numbered.length),
    sourceLinks: [],
  }
}

function titleCase(line: string): string {
  return line
    .toLowerCase()
    .replace(/(^|\s)\S/g, (c) => c.toUpperCase())
}

export const caseStudyModules = import.meta.glob('../../Sang-N-Portfolio-V2/content/case-studies/*.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const caseStudies: CaseStudy[] = Object.entries(caseStudyModules)
  .map(([path, text]) => {
    const match = path.match(/(\d+)-[a-z-]+-case-study\.txt$/)
    const id = match ? match[1] : ''
    return parseCaseStudy(id, text)
  })
  .sort((a, b) => a.id.localeCompare(b.id))

export function caseStudyFor(project: Project): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.id === project.id)
}

const homepageText: Record<string, string> = Object.fromEntries(
  Object.entries(
    import.meta.glob('../../Sang-N-Portfolio-V2/content/*.txt', {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>
  ).map(([path, text]) => [path.split('/').pop() ?? '', text])
)

export interface ProfileData {
  name: string
  location: string
  title: string
  experience: string
  focus: string
  summary: string[]
  positioning: string[]
  achievements: { text: string }[]
  roles: {
    title: string
    org: string
    dates: string
    paragraphs: string[]
  }[]
  industries: string[]
  whyWorkWithMe: { label: string; text: string }[]
  contactInvitation: string
}

export const profile: ProfileData = (() => {
  const text = homepageText['professional-profile.txt'] ?? ''
  const lines = text.split(/\r?\n/)
  const pick = (label: string) =>
    lines.find((l) => l.startsWith(`${label}:`))?.replace(new RegExp(`^${label}:\\s*`), '') ?? ''

  const summary: string[] = []
  const positioning: string[] = []
  const achievements: { text: string }[] = []
  const roles: ProfileData['roles'] = []
  let industries: string[] = []
  const why: { label: string; text: string }[] = []

  let section = ''
  let currentRole: ProfileData['roles'][number] | null = null

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    if (line === 'PROFESSIONAL SUMMARY') { section = 'summary'; continue }
    if (line === 'PROFESSIONAL POSITIONING') { section = 'positioning'; continue }
    if (line === 'CORE EXPERTISE' || line === 'SELECTED SKILLS') { section = ''; continue }
    if (line === 'SELECTED PROFESSIONAL ACHIEVEMENTS') { section = 'achievements'; continue }
    if (line === 'EMPLOYMENT HISTORY') { section = 'employment'; continue }
    if (line === 'INDUSTRIES AND DOMAINS') { section = 'industries'; continue }
    if (line === 'WHY WORK WITH ME') { section = 'why'; continue }
    if (line === 'CONTACT POSITIONING') { section = 'contact'; continue }
    if (line.startsWith('Note:')) continue

    if (section === 'summary') summary.push(line)
    else if (section === 'positioning') positioning.push(line)
    else if (section === 'achievements') {
      if (line.startsWith('•')) achievements.push({ text: line.replace(/^•\s*/, '') })
    } else if (section === 'employment') {
      const roleMatch = line.match(/^(.*?)\s*\|\s*(.*?)$/)
      if (roleMatch) {
        currentRole = { title: roleMatch[1], org: roleMatch[2], dates: '', paragraphs: [] }
        roles.push(currentRole)
      } else if (currentRole && !currentRole.dates && /^(January|February|March|April|May|June|July|August|September|October|November|December)/.test(line)) {
        currentRole.dates = line
      } else if (currentRole) {
        currentRole.paragraphs.push(line)
      }
    } else if (section === 'industries') {
      industries = industries.concat(line.split(';').map((s) => s.trim()).filter(Boolean))
    } else if (section === 'why') {
      if (line.startsWith('•')) {
        const m = line.replace(/^•\s*/, '').match(/^(.*?):\s*(.*)$/)
        if (m) why.push({ label: m[1], text: m[2] })
      }
    }
  }

  return {
    name: pick('Name'),
    location: pick('Location'),
    title: pick('Professional title'),
    experience: pick('Experience'),
    focus: pick('Professional focus'),
    summary,
    positioning,
    achievements,
    roles,
    industries,
    whyWorkWithMe: why,
    contactInvitation: '',
  }
})()

export const homepageCopy = (() => {
  const text = homepageText['homepage.txt'] ?? ''
  const pick = (label: string) => {
    const m = text.match(new RegExp(`^${label}:\\s*(.*)$`, 'm'))
    return m ? m[1].trim() : ''
  }
  const achievementsBlock = text.match(/SELECTED REPORTED ACHIEVEMENTS\n([\s\S]*)$/)
  const achievements: { metric: string; label: string; detail: string }[] = []
  if (achievementsBlock) {
    for (const line of achievementsBlock[1].split('\n')) {
      const m = line.trim().match(/^(\S[^—]*?)\s+—\s+(.*)$/)
      if (m) {
        const metric = m[1].trim()
        achievements.push({ metric, label: metric.split(' — ')[0], detail: m[2] })
      }
    }
  }
  return {
    headline: pick('Primary headline'),
    supporting: pick('Supporting line'),
    tagline: pick('Tagline'),
    introduction: pick('Introduction'),
    primaryAction: pick('Primary action'),
    secondaryAction: pick('Secondary action'),
    contactAction: pick('Contact action'),
    about: pick('About'),
    approach: pick('Approach'),
    invitation: pick('Contact invitation'),
    achievementsNote:
      achievementsBlock?.[1]
        .split('\n')
        .filter((l) => l.trim() && !l.includes('—'))
        .map((l) => l.trim())
        .join(' ') ?? '',
    achievements,
  }
})()
