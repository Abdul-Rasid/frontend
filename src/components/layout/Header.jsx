import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IoIosLogIn } from "react-icons/io";
import { IoCart, IoLogOut, IoPerson, IoPersonAdd, IoPersonCircle } from 'react-icons/io5';
import { isLoggedIn } from '../../api/userApi';
import { MdDashboard } from 'react-icons/md';


const Header = () => {


    const auth = isLoggedIn()
    const navigate= useNavigate()
    
    const handleLogout = () => {
        localStorage
    }


    return (    
        <>
        <div className="container-fluid">
            <div className="row bg-dark text-white" >
                <div className='col-md-3 fw-bold fs-3 text-center py-2'><Link className="navbar-brand" to="/">Store</Link></div>
                <div className='col-md-6 py-2 d-flex'>
                    <form className='d-flex align-items-center'>
                            <input type="search" className="form-control me-2" id="Search" placeholder="Search"/>
                            <button type="submit" className="btn btn-warning">Search</button>
                        </form>
                </div>
                <div className='col-md-3 d-flex justify-content-evenly py-2'>
                    {
                        auth ? auth.role == 1 ?<>
                            <Link to ='/admin/dashboard' className='text-warning fs-3'><MdDashboard /></Link>
                            <span className='text-warning fs-3'><IoLogOut/></span>
                        </>
                        :
                        <>
                            <Link to ='/profile' className='text-warning fs-3'><IoPersonCircle/></Link>
                            {/* <span><IoLogOut/></span> */}
                            <Link to ={'/cart'} className='text-warning fs-3'><IoCart/></Link>
                            <span className='text-warning fs-3'><IoLogOut/></span>
                        </>
                    :
                    <>
                    <Link to ='/login' className='text-warning fs-3'><IoIosLogIn /></Link>
                    <Link to ={'/register'} className='text-warning fs-3'><IoPersonAdd/></Link>
                    </>
                    }
                    {/* <Link to ='/login' className='text-warning fs-3'><IoIosLogIn /></Link>
                    <Link to ={'/register'} className='text-warning fs-3'><IoPersonAdd/></Link>
                    <Link to ={'/cart'} className='text-warning fs-3'><IoCart/></Link> */}
                </div>
            </div>
        </div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/products">Products</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/services">Services</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="blogs">Blogs</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contac">Contact</Link>
                            </li>
                        </ul>
                        
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header