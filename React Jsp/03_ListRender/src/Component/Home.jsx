import React from 'react'

const Home = () => {
    return (
        <div className="row mb-4">
            <div className="col-12">
                <div className="card shadow">
                    <div className="card-body bg-dark text-white">
                        <h3 className="mb-3">Search for Job</h3>
                        <div className="input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search job role..."
                            />
                            <button className="btn btn-warning">
                                Search
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home