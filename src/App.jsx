import NavBar from './components/NavBar'
import NavBarLogin from './components/NavBarLogin'
import CreateAccount from './components/CreateAccount'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import ServiceProviderInfo from './Pages/ServiceProviderInfo'
import PageNotFound from './Pages/PageNotFound'
function App() {
  

  return (
    <>
      <NavBar />
      <Routes>
        <Route path='/login' element={<Login />}></Route>
        <Route path='/sign-up' element={<CreateAccount />}></Route>
        <Route path='/' element={<Home />}/>
        <Route path='/provider-info' element={<ServiceProviderInfo />} />
        <Route path='*' element={<PageNotFound />}/>
      </Routes>
      {/* <NavBarLogin /> */}
    </>
  )
}

export default App
