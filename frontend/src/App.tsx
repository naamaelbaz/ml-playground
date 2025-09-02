import HomePage from './pages/HomePage/HomePage'
import MidStagePage from './pages/MidStagePage/MidStagePage'; 
import {BrowserRouter as  Router, Routes, Route} from "react-router-dom";
import './App.css'


function App() {


  return (
    <>
    <Router>
      <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/options" element={<MidStagePage/>}/>
      </Routes>
    </Router>
       
    </>
  )
}

export default App
