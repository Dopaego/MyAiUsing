import type { ParsedJD } from '../types/jd.types.js'

const KEYWORDS = [
  'react',
  'vue',
  'typescript',
  'javascript',
  'node',
  'express',
  'next.js',
  'vite',
  'webpack',
  'llm',
  'rag',
  'agent',
  'langchain',
  'mysql',
  'postgresql',
  'redis',
  'docker',
  'git',
]

const MUST_SIGNALS = ['熟悉', '掌握', '必须', '必备', 'required', 'must have']
const BONUS_SIGNALS = ['加分', '优先', 'bonus', 'plus', '加分项']

export function parseJDText(text: string): ParsedJD {
    const lower = text.toLowerCase()

    const keywords = KEYWORDS.filter((k) => lower.includes(k))
    const mustHaveSignals = MUST_SIGNALS.filter((s) => lower.includes(s.toLowerCase()))
    const bonusSignals = BONUS_SIGNALS.filter((s) => lower.includes(s.toLowerCase()))

    let level: ParsedJD['level'] = 'junior'
    if (lower.includes('实习') || lower.includes('intern')) level = 'intern'
    if (lower.includes('3年') || lower.includes('3+')) level = 'mid'
    if (lower.includes('5年') || lower.includes('senior')) level = 'senior'

    return {
        keywords, level, mustHaveSignals, bonusSignals
    }
}