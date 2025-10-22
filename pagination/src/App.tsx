
import { Route, Routes } from 'react-router-dom'
import Layout from './Layout/Layout'
import Userdashboard from './user/dashboard'


function App() {
  

  return (
   
    <Routes>
      <Route element={<Layout/>}>
         <Route path='/' element={<Userdashboard/>}/>
      </Route>
    </Routes>

      
       
    
  )
}

export default App
