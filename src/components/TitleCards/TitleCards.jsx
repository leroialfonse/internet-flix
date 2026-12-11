import React, { useEffect, useRef, useState } from 'react'
import "./TitleCards.css"
import cards_data from '..//../assets/cards/Cards_data'
import { Link } from 'react-router-dom';




const TitleCards = ({title, category}) => {

  // data from the TMDB database, for up to date and live movie info.
  const [apiData, setApiData] = useState([]);

  //Allows for a ref to make the images scroll
const cardsRef = useRef();

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMDk4MTQ4N2QyZTczNWI1YzA2OTk5YzI3YjQ5YzBiMiIsIm5iZiI6MTc3NjI4MzMyNC4xODcsInN1YiI6IjY5ZGZlZWJjMWMwMzFkZjZhMWI3ZmEzNyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.PExWDoQ8gephZNSwhYz-vrUPhr3dKAhbYBTToMaXZDU'
  }
};



const handleWhellScroll = (event) => {
  event.preventDefault;
  cardsRef.current.scrollLeft += event.deltaY;
}


useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
  .then(res => res.json())
  .then(res => setApiData(res.results))
  .catch(err => console.error(err));

  cardsRef.current.addEventListener('wheel', handleWhellScroll)
}, []) 


  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {/* {cards_data .map( (card, index) => { */}
        {apiData  .map( (card, index) => {
          return (
            <Link to={`/player/${card.id}`} className="card" key={index}>
              <img src={`http://image.tmdb.org/t/p/w500`+card.backdrop_path} alt="Movie Image" />
              <p>{card.original_title}</p>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default TitleCards
