import React, { useContext, useEffect, useState } from 'react'
import MoviesContext from './MoviesContext'

function Home() {

    const { movieList, selectedMovie, setSelectedMovie, addToWatched, addToWatchLater } = useContext(MoviesContext)

    const { watched, watchLater } = useContext(MoviesContext)
    const isWatched = watched.some(m => m.id === selectedMovie?.id)
    const isWatchLater = watchLater.some(m => m.id === selectedMovie?.id)

    return (
        <section className="container mt-3 ">
            <div className="row">
                <div className="col-9">
                    <ul className='list-group gap-2' id='movie-list'>
                        {
                            movieList.map((movie) => {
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
                <div className="col-3">
                    <div className="sticky-top z-0" style={{ top: '80px' }}>
                        {
                            selectedMovie ? (
                                <div className="card p-4 shadow-lg">
                                    <img
                                        src={selectedMovie.poster}
                                        alt={selectedMovie.name}
                                        className='card-img-top rounded mb-3 h-100'
                                        style={{ objectFit: 'cover', width: '100%' }}
                                    />
                                    <h2>{selectedMovie.name}</h2>
                                    <h4>Year: {selectedMovie.year}</h4>
                                    <p>
                                        <strong>Actor:</strong> {selectedMovie.Actor} <br />
                                        <strong>Actress:</strong> {selectedMovie.Actress}
                                    </p>
                                    <div className="card-footer">
                                        <button
                                            className='btn btn-success btn-sm me-2'
                                            disabled={isWatched}
                                            onClick={() => addToWatched(selectedMovie)}
                                        >
                                            {isWatched ? "Already Watched" : "Mark as Watched"}
                                        </button>

                                        <button
                                            className='btn btn-warning btn-sm'
                                            disabled={isWatched}
                                            onClick={() => addToWatchLater(selectedMovie)}
                                        >
                                            {isWatchLater ? "added to WatchLater" : "WatchLater"}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center mt-5 text-muted">
                                    <h4>Select a movie to see details</h4>
                                </div>
                            )
                        }
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Home