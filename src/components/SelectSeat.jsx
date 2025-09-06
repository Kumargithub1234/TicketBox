import React, { useEffect, useState } from 'react'
import { Button, Col, Row } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'

const SelectSeat = () => {
    const location = useLocation()
    const {title} = location.state
    const [seatMatrix, setSeatMatrix] = useState([])
    const [selectedSeats, setSelectedSeats] = useState([])
    const navigate = useNavigate()

    const getSeats = () => {
        let totalRows = 5;
        let numberSeatsInARow = 8;
        let row = 0
        let tempSeats = []
        let ch = 'A'
        
        while( row < totalRows){
            let col = 1
            let rowArr = []
            while( col <= numberSeatsInARow){
               rowArr.push(ch + col)
               col++
            }
            tempSeats.push(rowArr)
            row++
            ch = String.fromCharCode(ch.charCodeAt(0) + 1) // incrementing the letters are A,B,C....,
        }
        setSeatMatrix(tempSeats)
    }
  
    useEffect(()=> {
        getSeats()
    }, [])

    const handleSelect = (newSeat) => {
        if (selectedSeats.includes(newSeat)) {
           setSelectedSeats(selectedSeats.filter(seat => seat !== newSeat));
        } else {
          setSelectedSeats([...selectedSeats, newSeat]);
        }
    }


  return (
    <div style={{padding: 65, backgroundColor: 'lightcyan', height: '92vh'}}>
        <div>
            <h2  style={{display: 'inline-block'}}>{title}</h2>
            <h4  style={{display: 'inline-block', marginLeft: 450}}>Screen this side</h4>
        </div>
        <div style={{marginTop: 45}}>
            {
                seatMatrix.map((seats, index)=>{
                    return(
                        <Row key={index}>
                            {
                                seats.map((seat)=> {
                                    let isSlected = selectedSeats.indexOf(seat) > -1
                                    return(
                                    <Col key={seat} style={{marginBottom: 35}}>
                                        <Button style={{backgroundColor: isSlected ? 'green' : 'gray', border: 'none'}}  onClick={()=> handleSelect(seat)}>{seat}</Button>
                                    </Col>
                                    )
                                })
                            }
                        </Row>
                    )
                })
            }
            
        </div>
        <div>
            {
                selectedSeats.length > 0 ?
               <div  style={{display: 'flex', marginTop: 10}}>
                  { selectedSeats.map((seat, i)=> {
                        return(
                            <div key={i} style={{marginRight: 8}}>
                                {seat}
                            </div>          
                        )
                    })
                    }
                        <span>Seats Selected</span>
               </div> 
               :   <div>No Seats Selected</div>
            }
           
        </div>

        <div>
            <h4 style={{marginBottom: 10, marginTop: 10}}>Total: Rs: {selectedSeats.length * 200}</h4>
            <Button onClick={()=> navigate('/success')}>Checkout</Button>
        </div>

    </div>
  )
}

export default SelectSeat