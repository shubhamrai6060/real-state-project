import React from 'react'
import { FaHome } from "react-icons/fa";
import Typewriter from 'typewriter-effect';
import { FaBed, FaCar } from "react-icons/fa";

const Slider = () => {
  return (
    <>
      <div className="row bg py-5" style={{ minHeight: "400px" }}>
        <div className="col-10 mx-auto">
          <div className="row d-flex align-items-center">
            {/* Text Content */}
            <div className="col-sm-6  mb-4 ">
              <p className="fs-5">
                <FaHome className="me-2 ic" />
                About Us
              </p>
              <b className="typewriter">
                <Typewriter
                  options={{
                    strings: ['Today Sells Properties'],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </b>
              <p className='mt-3'>
                Houses allow you to design unlimited pannels and focusing on buy, sell and rent the home, it is a userfriendly and you  will be manage according to your dreams. It will be focus on three domains.
              </p><br />
              <p><b>1.Buy a House</b></p><br />
              <p><b>2.Rent a House</b></p><br />
              <p><b>3.Sell a House</b></p><br />
              <div className="property-info-row">
              <div className="info-box">
                <FaBed />
                <span>3</span>
                <span>Bedrooms</span>
              </div>
              <div className="info-box">
                <FaBed />
                <span>2</span>
                <span>Bedrooms</span>
              </div>
              <div className="info-box">
                <FaBed />
                <span>2</span>
                <span>Car parking</span>
              </div>
              <div className="info-box">
                 <FaCar />
                <span>3450</span>
                <span>square Ft</span>
              </div>
            </div>
              <img height='170' width='170' src='img/11.jpg.jpeg' style={{ marginRight: '20px' }} />
              <img height='170' width='170' src='img/12.jpg.jpeg' style={{ marginRight: '20px' }} />
              <img height='170' width='170' src='img/13.jpg.jpeg' />
            </div>

            {/* Image Content */}
            <div className="col-sm-6  text-center">
              <img
                src="img/9.png"
                alt="Real Estate"
                className="img-fluid rounded "
                style={{ maxHeight: "550px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Slider
