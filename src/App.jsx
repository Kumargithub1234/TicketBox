import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Button } from 'react-bootstrap';
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';

import logo from './assets/logo.png'
import { Route, Routes, useNavigate } from 'react-router-dom';
import Movie from './components/Movie';
import SelectSeat from './components/SelectSeat';
import Success from './components/Success';
import { useEffect, useState } from 'react';

function App() {
  const [user, setUser] = useState()
  const navigate = useNavigate()

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail')
    if(userEmail){
      setUser(userEmail)
    }
  }, [user])

  const handleLogout = () => {
    localStorage.removeItem('userEmail')
    setUser(null)
    navigate('/login')
  }
  
  return (
      <div>
        <Navbar bg="light" variant='light'>
          <Container>
            <Navbar.Brand href="/">
              <img
                src={logo}
                width="30"
                height="30"
                className="d-inline-block align-top"
              />{' '}
              Ticket Box
            </Navbar.Brand>
              {user && <Button variant='danger' onClick={() => handleLogout() }>Logout</Button>}
          </Container>
        </Navbar>

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/login' element={<Login setUser={setUser}/>} />
          <Route path='/signup' element={<Signup setUser={setUser}/>} />
          <Route path='/movie/:id' element={<Movie/>} />
          <Route path='/select' element={<SelectSeat/>} />
          <Route path='/success' element={<Success/>} />
        </Routes>

      </div>
  )
}

export default App
