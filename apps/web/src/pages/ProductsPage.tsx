import { useQuery } from '@tanstack/react-query'
import { api } from '../lib/api'

export function ProductsPage() {
  const { data = [], isLoading, error } = useQuery({ queryKey: ['products'], queryFn: api.products })
  return <><div className="page-heading"><div><p className="eyebrow">Knowledge base</p><h1>Products</h1><p>Reviewed and reusable product intelligence.</p></div></div>
  {isLoading ? <div className="state-card">Loading products…</div> : error ? <div className="state-card error">Products could not be loaded.</div> : data.length === 0 ? <div className="empty-state"><h2>No products yet</h2><p>Research and approve products to build the organization knowledge base.</p></div> : <div className="table-wrap"><table><thead><tr><th>Manufacturer</th><th>Model</th><th>Name</th><th>Category</th><th>Status</th></tr></thead><tbody>{data.map(p=><tr key={p.id}><td>{p.manufacturer}</td><td>{p.model}</td><td>{p.name}</td><td>{p.category}</td><td><span className="badge">{p.status}</span></td></tr>)}</tbody></table></div>}</>
}
