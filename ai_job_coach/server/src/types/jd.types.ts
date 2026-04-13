export type JdLevel = 'intern' | 'junior' | 'mid' | 'senior'

export type ParsedJD = {
    keywords: string[]
    level : JdLevel
    mustHaveSignals: string[]
    bonusSignals: string[]
}

export type ParseJDInput = {
    jdText: string
}