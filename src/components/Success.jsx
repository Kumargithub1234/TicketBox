import React from 'react'
import { Row, Col } from 'react-bootstrap'

import ImageOne from '../assets/success-1.png'
import ImageTwo from '../assets/success-2.png'

const Success = () => {
  return (
    <div style={{padding: 100, backgroundColor: '#FCE4EC', height: '92vh'}}>
        <Row>
            <Col>
               <div  style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                    <div>
                        <img style={{width:300, height: 300}} src={ImageOne} alt="" />
                    </div>
                    <div style={{marginTop: 30, marginRight: 80, display:'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <h3>Tickets Confirmed!</h3>
                        <h5>Enjoy your movie</h5>
                    </div>
               </div>
            </Col>
            <Col>
               <div  style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <img style={{width:300, height: 300}}  src={ImageTwo} alt="" />
               </div>
            </Col>
        </Row>
    </div>
  )
}

export default Success