import "./contact.css"
import { useContext, useRef, useState } from "react"
import { ThemeContext } from "../../context/DarkMode"
import emailjs from '@emailjs/browser'
import { DevicePhoneMobileIcon, EnvelopeIcon, GlobeAmericasIcon} from "@heroicons/react/24/outline"

function Contact() {
  const form = useRef();
  const theme = useContext(ThemeContext);
  const darkMode = theme.state.darkMode;
  const [buttonText, setButtonText] = useState('Submit');

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.sendForm('portfolio', 'template', form.current, 'eRNUslGAo4HXHq4jH')
      .then((result) => {
          console.log(result.text);
          setButtonText('Sent!');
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
              <DevicePhoneMobileIcon className="c-icon"/>
              <a style={{color: darkMode ? "white" : "black"}}
                href="tel:+55 11 99379-4570" >
                  +55 11 99379-4570
              </a>
            </div>
            <div className="c-info-item">
              <EnvelopeIcon className="c-icon"/>
              <a style={{color: darkMode ? "white" : "black"}}
                className="c-icon-text"
                href="mailto:arthurfont2000@gmail.com" >
                  arthurfont2000@gmail.com
              </a>
            </div>
            <div className="c-info-item">
              <GlobeAmericasIcon className="c-icon"/>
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