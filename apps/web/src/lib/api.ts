import type { Dashboard, Product, ResearchJob } from '../types'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '')

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
  })
  if (!response.ok) throw new Error(`API request failed: ${response.status}`)
  return response.json() as Promise<T>
}

export const api = {
  dashboard: () => request<Dashboard>('/api/dashboard'),
  products: () => request<Product[]>('/api/products'),
  createResearch: (query: string) => request<ResearchJob>('/api/research', { method: 'POST', body: JSON.stringify({ query }) }),
  research: (id: number) => request<ResearchJob>(`/api/research/${id}`),
}
