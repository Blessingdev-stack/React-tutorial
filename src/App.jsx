import Button from "./assets/components/button"
import counterBtn from "./assets/components/counterBtn"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import home from "./pages/home"
import About from "./pages/About"

function App() {
  

  return (
    <>
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<home/>}/>
      <Route path="/About" element={<About/>}/>
     </Routes>
    </BrowserRouter>
   </>
  )
}

export default App
