import React from 'react'
import './contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'
const Contact = () => {
    const [result, setResult] = React.useState("");
         const onSubmit = async (event) => {
          event.preventDefault();
          setResult("Sending....");
          const formData = new FormData(event.target);
      
          formData.append("access_key", "74b6d0bb-bb83-4a79-ac68-418841290b43");
      
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
          });
      
          const data = await response.json();
      
          if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
          } else {
            console.log("Error", data);
            setResult(data.message);
            event.target.reset();
          }
        };
    return (

      
    

    <div className='contact'>
      <div className="contact-col">
        <h3>Sent us a message <img src={msg_icon} alt="" /></h3>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum velit incidunt eaque fugit culpa excepturi, aliquid tempora vero minus sed?</p>
        <ul>
            <li><img src={mail_icon} alt="" />nabin123@gmail.com</li>
            <li><img src={phone_icon} alt="" />897878878</li>
            <li><img src={location_icon} alt="" />Chhatrapur,989898</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
            <label >Your Name</label>
            <input type="text" name="name" placeholder='Enter your name' required /><br></br>
            <label >Your Phone No.</label>
            <input type="tel" name="phone" placeholder='Enter your Phone Number' required /><br></br>
            <label >Write your message here</label>
            <textarea name="message" row="6" placeholder='Enter your message' required/><br></br>
            <button type="submit" className='btn dark-btn'>Submit Now <img src={white_arrow} alt="" /></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
