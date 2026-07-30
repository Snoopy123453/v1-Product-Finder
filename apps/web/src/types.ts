export type Dashboard = {
  products: number
  research_jobs: number
  completed_jobs: number
  evidence_sources: number
}

export type Evidence = {
  id: number
  title: string
  url: string
  source_type: string
  score: number
  summary: string
}

export type ResearchJob = {
  id: number
  query: string
  status: string
  progress: number
  message: string
  evidence: Evidence[]
}

export type Product = {
  id: number
  manufacturer: string
  model: string
  name: string
  category: string
  status: string
  created_at: string
}
