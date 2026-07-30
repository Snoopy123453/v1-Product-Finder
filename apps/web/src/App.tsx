import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { DashboardPage } from './pages/DashboardPage'
import { ResearchPage } from './pages/ResearchPage'
import { ProductsPage } from './pages/ProductsPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

export default function App() {
  return <Routes><Route element={<AppShell/>}><Route path="/" element={<DashboardPage/>}/><Route path="/research" element={<ResearchPage/>}/><Route path="/products" element={<ProductsPage/>}/><Route path="/projects" element={<PlaceholderPage title="Projects"/>}/><Route path="/settings" element={<PlaceholderPage title="Settings"/>}/></Route></Routes>
}
