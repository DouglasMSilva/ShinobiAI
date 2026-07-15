import { Routes, Route } from 'react-router-dom'

import SignUp from './SignUp'
import Login from './Login'
import Entry from './Entry'
import Home from './Home';

function App() {
  

  return (
    <Routes>
      <Route path="/" element={< Entry/>} />
      <Route path="signup" element={<SignUp />} />
      <Route path="login" element={<Login />} />
      <Route path="home" element={<Home />} />
    </Routes>
  )
}

export default App
