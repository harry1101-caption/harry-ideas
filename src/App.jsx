import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SmartRecommendation from './features/smart-recommendation'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/smart-recommendation" replace />} />
        <Route path="/smart-recommendation" element={<SmartRecommendation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
