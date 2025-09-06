import React from 'react'
import {Row, Col, Container} from 'react-bootstrap'
import loginPageImage from '../assets/login.png'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Login = ({setUser}) => {

    const [email, setEmail] = useState('')
    const navigate = useNavigate()

    const handleSubmit = () => {
        localStorage.setItem('userEmail', email)
        setUser(email)
        navigate('/')
    }

  return (
    <div className='auth-container'>
        <Container>
            <Row>
            <Col className='auth-inner-container'>
              <div>
                <img width={600} height={500} src={loginPageImage} alt="" />
                <h1 style={{color: 'white', margin: 0}}>BOOK TICKETS | EARN POINTS</h1>
              </div>
            </Col>
            <Col className='auth-inner-container'>
                <Card style={{width: '25rem', padding: 25, borderRadius: 25}}>
                    <Card.Body>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3" controlId="formBasicEmail">
                                <Form.Label className='label'>Email address</Form.Label>
                                <Form.Control type="email" value={email} placeholder="Enter email" 
                                   onChange={(e)=> setEmail(e.currentTarget.value)}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formBasicPassword">
                                <Form.Label className='label'>Password</Form.Label>
                                <Form.Control type="password" placeholder="Password" />
                            </Form.Group>

                            <Button className='login-btn' variant="primary" type="submit">
                                Login
                            </Button>
                        </Form>
                        <div style={{display: 'flex', justifyContent:'center', marginTop: 20}}>
                            New here? Please &nbsp; 
                            <span onClick={()=> navigate('/signup')} style={{textDecoration: 'underline', cursor: 'pointer', color: 'blue'}}>Signup</span>
                        </div>
                    </Card.Body>
                </Card>
            </Col>
        </Row>
        </Container>
    </div>
  )
}

export default Login