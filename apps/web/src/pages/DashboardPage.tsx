import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'

export function DashboardPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ['dashboard'], queryFn: api.dashboard })
  if (isLoading) return <div className="state-card">Loading dashboard…</div>
  if (error || !data) return <div className="state-card error">The API dashboard could not be loaded.</div>
  return <>
    <div className="page-heading"><div><p className="eyebrow">Overview</p><h1>Procurement dashboard</h1><p>Monitor research coverage and product intelligence.</p></div></div>
    <div className="metric-grid">
      <Metric label="Products" value={data.products}/><Metric label="Research jobs" value={data.research_jobs}/><Metric label="Completed" value={data.completed_jobs}/><Metric label="Evidence sources" value={data.evidence_sources}/>
    </div>
    <div className="panel"><h2>Commercial foundation</h2><p>The React application is connected to FastAPI. Add PostgreSQL, authentication, worker queues, and live provider connectors incrementally.</p></div>
  </>
}
function Metric({label,value}:{label:string,value:number}) { return <div className="metric-card"><span>{label}</span><strong>{value}</strong></div> }
