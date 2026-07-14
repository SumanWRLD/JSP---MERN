import React from 'react'
import Dashbord from './Dashbord'

const Home = ({children}) => {
    return (
        <>
        <div className="container mt-5">
            <div className="row align-items-center">
                <div className="col-6">
                    <h1 className="mb-3">Hey Admin!!</h1>

                    <p className="text-muted">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Mollitia dolorum itaque quasi delectus molestias. A, iusto
                        ducimus eligendi esse aliquid officia ut repellat quos
                        voluptatem nisi eum voluptate ad in!
                    </p>
                </div>

                <div className="col-6 text-center">
                    <img
                        src="https://plus.unsplash.com/premium_photo-1720287601300-cf423c3d6760?q=80&w=1170&auto=format&fit=crop"
                        alt="admin"
                        className="img-fluid rounded shadow"
                        style={{
                            height: "400px",
                            width: "100%",
                            objectFit: "cover"
                        }}
                    />
                </div>

            </div>
        </div>
        {children}
        </>
    )
}

export default Home