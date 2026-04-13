import { httpPost } from './http'
import type { ParseJDResult } from '../types/jd'

type ParseJDResponse = {
  ok: true
  data: ParseJDResult
}

export function parseJD(jdText: string) {
  return httpPost<ParseJDResponse>('/api/jd/parse', { jdText })
}