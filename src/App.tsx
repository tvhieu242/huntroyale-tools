import { Routes, Route } from 'react-router-dom'
import { HeroProvider } from './context/HeroContext'
import { RuleProvider } from './context/RuleContext'
import Layout from './components/Layout'
import Heroes from './pages/Heroes'
import Rules from './pages/Rules'
import Battle from './pages/Battle'

function App() {
  return (
    <HeroProvider>
      <RuleProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Heroes />} />
            <Route path="/heroes" element={<Heroes />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/battle" element={<Battle />} />
          </Routes>
        </Layout>
      </RuleProvider>
    </HeroProvider>
  )
}

export default App
