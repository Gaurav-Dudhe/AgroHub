import React from 'react'
import "./Menubar.css"

const Menubar = () => {
    const { Name } = sessionStorage;
   const {role}=sessionStorage
   console.log(role)
    return (

        <div>
            <nav className="navbar navbar-expand-xl navbar-light bg-white">
                <div className="container-fluid" id='MenubarNav'>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-mdb-toggle="collapse"
                        data-mdb-target="#navbar"
                        aria-controls="navbar"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <i className="fas fa-bars"></i>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarExample01">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item active pr-4">
                           
                                <a className="nav-link pr-4" aria-current="page" href="/homePage">Home</a>
                                </li>
                                <li className="nav-item">
                                <a className="nav-link" href="/profile">Profile</a>
                                </li>
                            <li className="nav-item" >
                          { role == "Buyer" &&

                                <a className="nav-link" href="/cart" >Cart</a>
                           
                           }
                           </li>
                            <li className="nav-item">
                                <a className="nav-link" href="/faq">FAQ's</a>
                                </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )

}

export default Menubar
