export interface Certificate {
  id: string
  certificateId: string
  holderName: string
  email: string
  program: string
  issuedDate: string
  expiryDate: string
  status: 'verified' | 'pending' | 'expired'
  description: string
  skills: string[]
  duration: string
  score: number
}

export interface SearchResult {
  certificates: Certificate[]
  total: number
  query: string
}
