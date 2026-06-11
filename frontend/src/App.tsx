import './App.css'
import HomePage from './pages/home'
import Admin from './pages/admin'
import { BrowserRouter as Router, Routes, Route } from 'react-router'
function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/admin' element={<Admin />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
