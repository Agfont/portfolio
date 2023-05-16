import "./contact.css"
import Phone from "../../img/phone.png"
import Address from "../../img/address.png"
import Email from "../../img/email.png"
import { useContext, useRef, useState } from "react"
import { ThemeContext } from "../../context/DarkMode"
import emailjs from '@emailjs/browser'

function Contact() {
  const form = useRef();
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;
  const [done, setDone] = useState(false);
  const [buttonText, setButtonText] = useState('Submit');

  function handleClick() {
    setButtonText('Sent!');
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm('portfolio', 'template', form.current, 'eRNUslGAo4HXHq4jH')
      .then((result) => {
          console.log(result.text);
          setDone(true);
      }, (error) => {
          console.log(error.text);
      });
  }
  return (
    <div className="c">
      <div className="c-bg"></div>
      <div className="c-wrapper">
        <div className="c-left">
          <h1 className="c-title">Let's do business together...</h1>
          <div className="c-info">
            <div className="c-info-item">
              <img 
                src={Phone}
                alt="" className="c-icon"
              />
              <a style={{color: darkMode ? "white" : "black"}}
                href="tel:+55 11 99379-4570" >
                  +55 11 99379-4570
              </a>
            </div>
            <div className="c-info-item">
              <img className="c-icon" src={Email} alt="" />
              <a style={{color: darkMode ? "white" : "black"}}
                href="mailto:arthurfont2000@gmail.com" >
                  arthurfont2000@gmail.com
              </a>
            </div>
            <div className="c-info-item">
              <img className="c-icon" src={Address} alt="" />
                São Paulo, Brasil
            </div>
          </div>
        </div>
        <div className="c-right">
          <p className="c-desc">
            <b>What's your story?</b> Get in touch.
          </p>
          <form ref={form} onSubmit={handleSubmit}>
            <input style={darkMode ? {backgroundColor: "#333", color: "white"} : {}} type="text" placeholder="Name" name="user_name" />
            <input style={darkMode ? {backgroundColor: "#333", color: "white"} : {}} type="text" placeholder="Subject" name="user_subject" />
            <input style={darkMode ? {backgroundColor: "#333", color: "white"} : {}} type="text" placeholder="Email" name="user_email" />
            <textarea style={darkMode ? {backgroundColor: "#333", color: "white", border: "none" } : {}} rows="5" placeholder="Message" name="message" />
            <button>{buttonText}</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact;