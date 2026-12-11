import React, { useEffect, useState } from 'react'
import "./Player.css"
import back_arrow_icon from "../../assets/back_arrow_icon.png"
import { useNavigate, useParams } from 'react-router-dom'


const Player = () => {

  const {id} = useParams();


  const navigate= useNavigate();

const [apiData, setApiData] = useState({
  name:"",
  key:"",
  published_at:"",
  type: "",
})



const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMDk4MTQ4N2QyZTczNWI1YzA2OTk5YzI3YjQ5YzBiMiIsIm5iZiI6MTc3NjI4MzMyNC4xODcsInN1YiI6IjY5ZGZlZWJjMWMwMzFkZjZhMWI3ZmEzNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PExWDoQ8gephZNSwhYz-vrUPhr3dKAhbYBTToMaXZDU'
  }
};

useEffect( () => {

  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));

},[])

  return (



    <div className='player'>
       <img onClick={() => {navigate('/')}} src={back_arrow_icon} alt="" />
       {/* original, not working with apiData.key */}
      <iframe width="90%" height="90%" src={`https://www.youtube.com/embed/${apiData.key}`} title='Trailer' frameBorder='0' allowFullScreen></iframe>
    
      <div className="player-info">
        <p>{apiData.published_at.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
       
      </div> 
 
    </div>
  )
}

export default Player
