import './App.css'
import HeroSection from './components/HeroSection/HeroSection'
import GuideSection from './components/GuideSection/GuideSection'
import TeamSection from './components/TeamSection/TeamSection'
import CollabSection from './components/CollabSection/CollabSection'
import ProductsSection from './components/ProductsSection/ProductsSection'
import Frame25Footer from './components/Frame25Footer/Frame25Footer'

function App() {
  return (
    <main className="app-shell">
      <HeroSection />
      <GuideSection />
      <TeamSection />
      <CollabSection />
      <ProductsSection />
      <Frame25Footer />
    </main>
  )
}

export default App
