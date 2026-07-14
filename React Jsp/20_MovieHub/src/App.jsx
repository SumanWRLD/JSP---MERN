import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Component/Home'
import Watched from './Component/Watched'
import WatchLater from './Component/WatchLater'
import MovieContext from './Component/MoviesContext'



function App(){

    const movies = [
        {
            id: 101,
            name: 'Dhurandhar',
            year: 2026,
            Actor: 'Ranveer Singh',
            Actress: 'xyz',
            poster: 'https://image.tmdb.org/t/p/original/po7U3As6Jp2zG9RopavoZMkdnr1.jpg'
        },
        {
            id: 102,
            name: 'Pathaan',
            year: 2023,
            Actor: 'Shah Rukh Khan',
            Actress: 'Deepika Padukone',
            poster: 'https://image.tmdb.org/t/p/original/8QVDXDiOGHRcAD4oM6MXjE0osSj.jpg'
        },
        {
            id: 103,
            name: 'Jawan',
            year: 2023,
            Actor: 'Shah Rukh Khan',
            Actress: 'Nayanthara',
            poster: 'https://image.tmdb.org/t/p/original/5qfQ8t7O0U6S0n7t7uZ2k3y8k3L.jpg'
        },
        {
            id: 104,
            name: 'Animal',
            year: 2023,
            Actor: 'Ranbir Kapoor',
            Actress: 'Rashmika Mandanna',
            poster: 'https://image.tmdb.org/t/p/original/7QX8t7s7mG9x7x7vZ3y7n8pZ8b.jpg'
        },
        {
            id: 105,
            name: 'KGF Chapter 2',
            year: 2022,
            Actor: 'Yash',
            Actress: 'Srinidhi Shetty',
            poster: 'https://image.tmdb.org/t/p/original/khNvZ7x6Z7t7y7Z7p7n7r7q7v7b.jpg'
        },
        {
            id: 106,
            name: 'Pushpa',
            year: 2021,
            Actor: 'Allu Arjun',
            Actress: 'Rashmika Mandanna',
            poster: 'https://image.tmdb.org/t/p/original/6KErczPBROQty7QoIsaa6wJYXZi.jpg'
        },
        {
            id: 107,
            name: 'War',
            year: 2019,
            Actor: 'Hrithik Roshan',
            Actress: 'Vaani Kapoor',
            poster: 'https://image.tmdb.org/t/p/original/8Y43POKjjKDGI9MH89NW0NAzzp8.jpg'
        },
        {
            id: 108,
            name: 'Brahmastra',
            year: 2022,
            Actor: 'Ranbir Kapoor',
            Actress: 'Alia Bhatt',
            poster: 'https://image.tmdb.org/t/p/original/x61qdvHIsr9U53FwoLVDQqAGur0.jpg'
        },
        {
            id: 109,
            name: 'RRR',
            year: 2022,
            Actor: 'Ram Charan',
            Actress: 'Alia Bhatt',
            poster: 'https://image.tmdb.org/t/p/original/4q2hz2m8hubgvijz8Ez0T2Os2Yv.jpg'
        },
        {
            id: 110,
            name: 'Leo',
            year: 2023,
            Actor: 'Vijay',
            Actress: 'Trisha Krishnan',
            poster: 'https://image.tmdb.org/t/p/original/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg'
        }
    ];

    const [movieList, setMovieList] = useState(movies);
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [watched, setwatched] = useState([]) ;
    const [watchLater, setwatchLater] = useState([]) ;

    const addToWatched = (movie) => {
    setwatched((prevWatched) => {
        // already in watched → do nothing
        if (prevWatched.find((m) => m.id === movie.id)) return prevWatched

        return [...prevWatched, movie]
    })

    setwatchLater((prevWatchLater) =>
        prevWatchLater.filter((m) => m.id !== movie.id)
    )
}

const addToWatchLater = (movie) => {
    setwatchLater((prevWatchLater) => {
        // already in watch later → do nothing
        if (prevWatchLater.find((m) => m.id === movie.id)) return prevWatchLater

        return [...prevWatchLater, movie]
    })
}


return(
  <>

    <MovieContext.Provider value={{movieList,selectedMovie,setSelectedMovie,watched,watchLater,addToWatched,addToWatchLater
}}>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element= {<Home />}></Route>
        <Route path='/watched' element= {<Watched />}></Route>
        <Route path='/watchlater' element={<WatchLater/>}></Route>
      </Routes>
    </BrowserRouter>
    </MovieContext.Provider>
    
  </>
)
}

export default App