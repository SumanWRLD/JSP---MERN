import React, { useContext, useState } from 'react';
import BookContext from './BookContext';
import ThemeContext from './ThemeContext';

function Input() {
  let [bookName, setBookName] = useState('');
  let [authorName, setAuthorName] = useState('');

  let{addBook} = useContext(BookContext)
  let{theme} = useContext(ThemeContext)
  function handleSubmit(e) {
    e.preventDefault();

    if (bookName.length > 0 && authorName.length > 0) {
      let newBook = {
        id: Date.now(),
        name: bookName,
        author: authorName,
        isChecked: false
      };

      addBook(newBook);
      setBookName('');
      setAuthorName('');
    }
  }

  return (
    <section className="container-fluid mt-5 ">
      <div className="row">
        <div className="col-6 m-auto">
          <div className={`card shadow ${theme ? 'bg-dark text-white' : 'bg-white text-dark'}`}>
            <div className="card-body">
              <form className="form-group" onSubmit={handleSubmit}>
                
                <input
                  className="form-control mt-3"
                  type="text"
                  placeholder="Enter book name"
                  value={bookName}
                  onChange={(e) => setBookName(e.target.value)}
                />

                <input
                  className="form-control mt-3"
                  type="text"
                  placeholder="Enter author name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                />

                <button type="submit" className="btn btn-warning mt-3 form-control">
                  Enter
                </button>

              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Input;