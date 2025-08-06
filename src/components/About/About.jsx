import React from 'react'
import './about.css'
import about_img from '../../assets/about.png'
import play_img from '../../assets/play-icon.png'
const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img src={play_img} alt="" className="play-icon" />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tommorow's Leader Today</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi odio ex itaque delectus aliquid consectetur, expedita libero rerum facilis natus?</p>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quas sed molestiae numquam! Inventore, quod at harum incidunt quibusdam cupiditate ipsa?</p>
        {/* <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum error possimus accusamus ad. Velit veniam facere architecto animi suscipit molestiae.</p> */}
      </div>
    </div>
  )
}

export default About
