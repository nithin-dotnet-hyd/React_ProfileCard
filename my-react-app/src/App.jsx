import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <Header />
        <div style={{ color: "black", fontSize: "20px", backgroundColor: "white",border: "3px solid black"}}>
        <h1>This is the main App Component</h1>
        </div>
        <Footer />
    </div>
    
  )
}

export default App
