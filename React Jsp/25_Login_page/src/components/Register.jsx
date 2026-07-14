import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';


function Register({ addUser, login }) {

    const Navigate = useNavigate()
    const [usn, setUsn] = useState('');
    const [pass, setPass] = useState('');
    const [email, setEmail] = useState('');

    function handleSignup() {
        const userData = { usn, pass, email };
        addUser(userData);
    }

    return (
        <>
            <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-4 m-auto">
                        <div className="card">
                            <div className="card-header bg-warning">
                                <h3 className='text-center' >sign up</h3>
                            </div>
                            <div className="card-body">
                                <form action="">
                                    <input required className='form-control mb-3' type="text" placeholder='set username' value={usn} onChange={(e) => { setUsn(e.target.value) }} />
                                    <input required className='form-control mb-3' type="email" placeholder='set email' value={email} onChange={(e) => { setEmail(e.target.value) }} />
                                    <input required className='form-control mb-3' type="password" placeholder='set password' value={pass} onChange={(e) => { setPass(e.target.value) }} />
                                    <button className='btn btn-warning form-control' type='submit' onClick={(e) => {
                                        e.preventDefault()
                                        handleSignup();
                                        {
                                            login && Navigate('/dashboard')
                                        }
                                    }}>sign up</button>

                                </form>
                                <h5>Account already exist? <Link to={'/'}>login</Link></h5>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default Register