import React, { useContext } from 'react'
import MoviesContext from './MoviesContext';

function Watched() {
  const { watched } = useContext(MoviesContext) ;

  console.log(watched);
  
  return (
    <>
      <section className="container-fluid">
        <div className="row">
          <div className="col-8 m-auto">
                    <ul className='list-group gap-2' id='movie-list'>
                        {
                            watched.map((movie) => {
                                return (
                                    <li
                                        key={movie.id} className='list-group-item p-5' onClick={() => setSelectedMovie(movie)} style={{ cursor: 'pointer' }}
                                    >
                                        <div className="row">
                                            <div className="col-4">
                                                <img src={movie.poster} alt={movie.name} className='img-fluid' style={{
                                                    height: '400px',
                                                    width: '100%',
                                                    objectFit: 'cover'
                                                }} />
                                            </div>
                                            <div className="col-8">
                                                <h3>Movie Name: {movie.name}</h3>
                                                <h4>Release Year: {movie.year}</h4>
                                                <h6>
                                                    <span>Actor: {movie.Actor}</span>,{" "}
                                                    <span>Actress: {movie.Actress}</span>
                                                </h6>
                                            </div>
                                        </div>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
        </div>
      </section>
    </>
  )
}

export default Watched