import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';


function Login({checkPass,login}) {

    const Navigate = useNavigate()
    const [usn, setUsn] = useState('') ;
    const [pass, setPass] = useState('') ;
    const [email,setEmail] = useState('') ;

    function handleLogin(){
        const userData = {usn,pass,email};
        console.log(userData);
        checkPass(userData) ;
    }

    return (
        <>
            <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-4 m-auto">
                        <div className="card">
                            <div className="card-header bg-warning">
                                <h3 className='text-center' >log in</h3>
                            </div>
                            <div className="card-body">
                                <form action="">
                                    <input required className='form-control mb-3' type="text" placeholder='Enter username' value={usn} onChange={(e)=>{setUsn(e.target.value)}}/>
                                    <input required className='form-control mb-3' type="email" placeholder='Enter email' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
                                    <input required className='form-control mb-3' type="password" placeholder='Enter password' value={pass} onChange={(e)=>{setPass(e.target.value)}} />
                                    <button className='btn btn-warning form-control' type='submit' onClick={(e)=>{e.preventDefault()
                                        handleLogin() ;
                                        login&& Navigate('/dashboard')
                                    }}>Log in</button>
                                    
                                </form>
                                <h5>New user? <Link to={'/register'}>register</Link></h5>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}



export default Login