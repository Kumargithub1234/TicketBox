import React, { useEffect, useState } from 'react'
import {Row, Col, Button } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

const IMAGE_API = 'https://image.tmdb.org/t/p/w400'

const Movie = () => {
  const location = useLocation()
  const {title, overview, poster_path} = location.state
  const [latitudeLongitude, setLatitudeLongitude] = useState({})
  const [theatres, setTheatres] = useState([])
  const Timings = ["10:00 AM", "02:00 PM", "06:00 PM", "09:00 PM"]
  const navigate = useNavigate()

  useEffect(()=> {
    if( 'geolocation' in navigator){
      navigator.geolocation.getCurrentPosition((position)=> {
      setLatitudeLongitude({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude
      })
    })
    }
  }, [])

  useEffect(()=>{
    if(Object.keys(latitudeLongitude).length > 0){
      const geoAPI = (`https://api.geoapify.com/v2/places?categories=entertainment.cinema&filter=circle:${latitudeLongitude.longitude},${latitudeLongitude.latitude},5000&bias=proximity:78.46106473453146,17.38878595&limit=20&apiKey=df45fc58baf94705b842d7dc9c9d39f0`)
      axios.get(geoAPI).then( (response) => {
        const featuresArr = response.data.features;
        console.log(response.data.features)
        const names = []
        featuresArr.map((feature) => names.push(feature.properties.name))
        setTheatres(names)
      })
    }
  }, [latitudeLongitude])

  return (
    <div>
      <Row style={{width: '100vw', height: '92vh', backgroundColor: '#DCEDC8'}}>
        <Col>
          <div style={{padding: 60}}>
            <img style={{height: '400px', width: '400px'}} src={IMAGE_API + poster_path} alt="" />
            <h3 style={{marginTop: 20, marginBottom: 20}}>{title}</h3>
            <p>{overview}</p>
          </div>
        </Col>
        <Col>
          <div style={{padding: 60}}>
            {
              theatres.splice(0,3).map((theatre, index) => {
                return(
                  <div key={index} style={{margin:20}}>
                    <h4>{theatre}</h4>
                    
                    <div>
                      {
                        Timings.map((time, i)=> {
                          return(
                            <Button onClick={()=> navigate('/select', {state: {title: title}})} key={i} style={{margin: 15}}>{time}</Button>
                          )
                        })
                      }
                    </div>
                  </div>
                )
              })
            }
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default Movie