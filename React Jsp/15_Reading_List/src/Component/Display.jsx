import React, { useContext } from 'react'
import BookContext from './BookContext'
import ThemeContext from './ThemeContext';

function Display() {
    let {books,deleteBook,toggleTick} = useContext(BookContext) ;
    let {theme} = useContext(ThemeContext)
  return (
    <>
        <section className="container-fluid mt-5">
            <div className="row">
                <div className="col-6 m-auto">
                    <div className={`card shadow ${theme ? 'bg-dark text-white' : 'bg-white text-dark'}`}>
                        <div className="card-body">
                            <ol className="list-group">
                            {
                                books.map((book)=>{
                                    return(
                                        <li className="list-group-item" key={book.id}>
                                            <input type="checkbox" checked={book.isChecked} onChange={()=>{
                                                toggleTick(book.id)
                                            }} className='form-check-input me-3' />
                                            <span className={`h5 ms-3 ${book.isChecked?'text-decoration-line-through':''}`}>{book.name}</span>
                                            <span className='h6 text-secondary ms-3'>By {book.author}</span>
                                            <span className='badge text-dark ms-3' style={{backgroundColor:book.isChecked?'green':'red'}}>{book.isChecked?'Completed':'Pending'}</span>
                                            <button className="btn float-end" onClick={()=>{
                                                deleteBook(book.id)
                                            }}>❌</button>
                                        </li>
                                    )
                                })
                            }
                        </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Display