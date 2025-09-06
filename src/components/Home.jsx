import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Card, CardImg, CardText } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'

const MOVIES_API = 'https://api.themoviedb.org/3/movie/popular?api_key=df5d24df6f7d180944b313475b1d65f8'
const IMAGE_API = 'https://image.tmdb.org/t/p/w400'

const Home = () => {
    const [movies, setMovies] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        const user = localStorage.getItem('userEmail');
        if(!user){
            navigate('/login')
        }
    }, [])

    useEffect( ()=> {
       async function getData(){
        const response = await axios.get(MOVIES_API)
        setMovies(response.data.results)
       }
       getData()
    }, [])

    const handleClick = (movie) => {
       navigate('/movie/'+ movie.id, {state: movie})
       console.log(movie)
    }

  return (
    <div style={{padding: 30, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', backgroundColor: '#C5CAE9'}}>
        {
            movies.map((movie)=> {
                return(
                    <div  key={movie.id} >
                        <Card onClick={()=> handleClick(movie)} style={{margin:10, padding: 25, cursor: 'pointer'}}>
                            <CardImg src={IMAGE_API + movie.poster_path} />
                            <Card.Title style={{marginTop: 10}}>{movie.title}</Card.Title>
                        </Card>
                    </div>
                )
            })
        }
    </div>
  )
}

export default Home