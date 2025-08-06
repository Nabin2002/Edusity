import React from 'react'
import './hero.css'
import dark_arrow from '../../assets/dark-arrow.png'
const Hero = () => {
  return (
    <div>
      <div className="hero container">
        <div className="hero-text">
            <h1>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Magni?</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Id itaque voluptatum ex, illum debitis similique inventore culpa eveniet magnam est.</p>
            <button className="btn">Explore More <img src={dark_arrow} alt="" /></button>

        </div>
      </div>
    </div>
  )
}

export default Hero
