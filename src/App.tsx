import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { StoreProvider } from './store'
import Header from './components/Header'
import Footer from './components/Footer'
import CompareTray from './components/CompareTray'
import HomePage from './pages/HomePage'
import BrowsePage from './pages/BrowsePage'
import ListingPage from './pages/ListingPage'
import ComparePage from './pages/ComparePage'
import SavedPage from './pages/SavedPage'
import SellPage from './pages/SellPage'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <StoreProvider>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/browse" element={<BrowsePage />} />
            <Route path="/car/:id" element={<ListingPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/sell" element={<SellPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <CompareTray />
    </StoreProvider>
  )
}
