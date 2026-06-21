import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './features/home'
import SmartRecommendation from './features/smart-recommendation'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/smart-recommendation" element={<SmartRecommendation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
