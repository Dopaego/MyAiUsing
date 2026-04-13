export type JdLevel = 'intern' | 'junior' | 'mid' | 'senior'

export type ParseJDResult = {
  keywords: string[]
  level: JdLevel
  mustHaveSignals: string[]
  bonusSignals: string[]
}