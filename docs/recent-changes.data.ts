import { defineLoader } from 'vitepress'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { parse } from 'yaml'

const { publicRoute } = createRequire(import.meta.url)('../scripts/routes.cjs')

export interface RecentEdit {
  title: string
  url: string
  author: string
  /** GitHub username, only when known from a noreply address. Never an email. */
  github: string | null
  date: string
}

export interface Contributor {
  author: string
  github: string | null
  edits: number
}

export interface RecentChanges {
  edits: RecentEdit[]
  contributors: Contributor[]
}

declare const data: RecentChanges
export { data }

const SEP = '\u001f'
const MARK = '\u001e'
const MAX_EDITS = 8
const MAX_CONTRIBUTORS = 8
const WINDOW_DAYS = 365

function isBot(name: string, email: string): boolean {
  return /\[bot\]/i.test(name) || /\[bot\]/i.test(email)
}

// The email is only inspected here to find a GitHub username. It is never returned.
function githubUser(email: string): string | null {
  const m = /^(?:\d+\+)?([A-Za-z0-9-]+)@users\.noreply\.github\.com$/i.exec(email)
  return m ? m[1] : null
}

function pageTitle(root: string, file: string): string {
  const path = resolve(root, file)
  const fallback = file.split('/').pop()!.replace(/\.md$/, '').replace(/_/g, ' ')
  if (!existsSync(path)) return fallback
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(readFileSync(path, 'utf8'))
  try {
    const title = match ? parse(match[1])?.title : null
    return typeof title === 'string' && title ? title : fallback
  } catch {
    return fallback
  }
}

export default defineLoader({
  watch: ['./pages/**/*.md'],
  load(): RecentChanges {
    const empty: RecentChanges = { edits: [], contributors: [] }
    const root = resolve(process.cwd(), 'docs')
    let out: string
    try {
      out = execFileSync(
        'git',
        ['log', '-n', '1000', '--no-merges', '--diff-filter=AMR', '--name-only',
          `--format=${MARK}%an${SEP}%ae${SEP}%aI`, '--', 'docs/pages'],
        { cwd: resolve(root, '..'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
      )
    } catch {
      return empty // no git or no history: the UI falls back to a call to action
    }

    const edits: RecentEdit[] = []
    const seen = new Set<string>()
    const counts = new Map<string, Contributor>()
    const cutoff = Date.now() - WINDOW_DAYS * 864e5

    for (const block of out.split(MARK).slice(1)) {
      const [header, ...rest] = block.split('\n')
      const [author, email, date] = header.split(SEP)
      if (!author || isBot(author, email ?? '')) continue
      const github = githubUser(email ?? '')
      const files = rest.map(f => f.trim()).filter(f => f.endsWith('.md') && f.startsWith('docs/pages/'))
      if (!files.length) continue

      if (new Date(date).getTime() >= cutoff) {
        // Group by name: one person may commit under several emails.
        const key = author.trim().toLowerCase()
        const c = counts.get(key) ?? { author, github, edits: 0 }
        c.github ??= github
        c.edits += 1
        counts.set(key, c)
      }

      for (const file of files) {
        if (edits.length >= MAX_EDITS || seen.has(file)) continue
        seen.add(file)
        const rel = file.replace(/^docs\//, '')
        edits.push({
          title: pageTitle(root, rel),
          url: publicRoute(rel),
          author,
          github,
          date,
        })
      }
    }

    const contributors = [...counts.values()]
      .sort((a, b) => b.edits - a.edits || a.author.localeCompare(b.author))
      .slice(0, MAX_CONTRIBUTORS)
    return { edits, contributors }
  },
})
