import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { SignUp } from './Pages/SignUp'
import { SignIn } from './Pages/SignIn'
import { ResendMail } from './Pages/ResendMail'
import { VerifyMail } from './Pages/VerifyMail'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SignIn></SignIn>
      {/* <SignUp></SignUp> */}
      {/* <ResendMail></ResendMail> */}
      {/* <VerifyMail></VerifyMail> */}
    </>
  )
}

export default App
