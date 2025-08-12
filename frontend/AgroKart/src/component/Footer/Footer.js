import React from 'react'
//import "react-responsive-carousel/lib/styles/carousel.min.css";
import '../Footer/Footer.css'

import InstaLogo from '../../assets/Instalogo.png'
import FacebookLogo from '../../assets/Facebooklogo.png'
import TwitterLogo from '../../assets/Twitterlogo.png'
import LinkedinLogo from '../../assets/Linkedinlogo.png'
import UpArrow from '../../assets/UpArrow.png'

export const Footer = () => {
  return (<div>
    <hr></hr>
    <div className="row p-2 mb-0">
      <div className="col-sm-6">
        <div className="card" id="Footer">
          <div className="card-body">
            <h5 className="card-title fw-bold text-uppercase">About Us</h5>
            <p className="card-text" id='aboutUsContent'>Welcome , your number one source for all type of  agricultural products -
              Agricultural Equipment's, Pesticides, Fertilizers, Insecticides, Seeds etc. . We're dedicated to giving you the very best of products,
              with a focus on three characteristics dependability, customer service and uniqueness.
            </p>
          </div>
        </div>
      </div>
      <div className="col-sm-6">
        <div className="card" id="Footer">
          <div className="card-body">
            <h5 className="card-title fw-bold text-uppercase">Get in touch </h5>
            <h6 id='contactUsContent'>Hey! We're happy to help you.</h6>
            <p id='connectUs' className="card-text">connect us here :</p>

            <a href="https://www.instagram.com/" target="_blank">
              <img id="InstaLogo" className="img-thumbnail rounded p-0 m-2" alt="Instagram" src={InstaLogo} />
            </a>
            <a href="https://www.facebook.com/" target="_blank">
              <img id="FacebookLogo" className="img-thumbnail rounded p-0 m-2" alt="Facebook" src={FacebookLogo} />
            </a>
            <a href="https://www.twitter.com/" target="_blank">
              <img id="TwitterLogo" className="img-thumbnail rounded p-0 m-2" alt="Twitter" src={TwitterLogo} />
            </a>
            <a href="https://in.linkedin.com/in/gaurav-dudhe" className="logo " target="_blank">
              <img id="LinkedinLogo" className="img-thumbnail rounded p-0 m-2" alt="LinkedIn" src={LinkedinLogo} />
            </a>

           
          </div>
        </div>
      </div>

    </div>

  <footer className="p-3 bg-light text-white text-center position-relative">
  <div className="container">
  <p className="lead">Copyright &copy; 2025 AgroHub Project by Aakash and Gaurav </p>



  <a href="#" className="position-absolute bg-light bottom-0 end-0 p-2">
          <button type="button" className="btn position-relative">
            <i className="bi bi-arrow-up-circle-fill h5"> <img id="UpArrow" src={UpArrow}></img></i>
          </button>
        </a>
      </div>
    </footer>
  </div>




  )
}
export default Footer