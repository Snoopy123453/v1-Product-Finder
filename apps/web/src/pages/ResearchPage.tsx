import { FormEvent, useEffect, useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'

export function ResearchPage() {
  const [query, setQuery] = useState('')
  const [jobId, setJobId] = useState<number | null>(null)
  const create = useMutation({ mutationFn: api.createResearch, onSuccess: job => setJobId(job.id) })
  const job = useQuery({ queryKey: ['research', jobId], queryFn: () => api.research(jobId!), enabled: jobId !== null, refetchInterval: q => q.state.data?.status === 'completed' || q.state.data?.status === 'failed' ? false : 1200 })
  useEffect(() => { if (job.data?.status === 'completed') create.reset() }, [job.data?.status])
  const submit = (event: FormEvent) => { event.preventDefault(); if (query.trim()) create.mutate(query.trim()) }
  return <>
    <div className="page-heading"><div><p className="eyebrow">Research agent</p><h1>Research a product</h1><p>Start a non-blocking research job and review normalized evidence.</p></div></div>
    <form className="research-form" onSubmit={submit}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Example: JOSAM 30000-5A-Z floor drain"/><button disabled={create.isPending}>Research product</button></form>
    {create.isError && <div className="state-card error">The research job could not be started.</div>}
    {job.data && <div className="panel"><div className="progress-row"><div><strong>{job.data.query}</strong><span>{job.data.message}</span></div><b>{Math.round(job.data.progress)}%</b></div><div className="progress"><i style={{width:`${job.data.progress}%`}}/></div>
      <div className="evidence-list">{job.data.evidence.map(item => <a key={item.id} href={item.url} target="_blank" rel="noreferrer"><div><strong>{item.title}</strong><span>{item.source_type} · Score {item.score}</span><p>{item.summary}</p></div></a>)}</div>
    </div>}
  </>
}
