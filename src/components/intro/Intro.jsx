import "./intro.css"
import Me from "../../img/me.jpeg";
import { useState } from "react";
import { useEffect } from "react";

const Intro = () => {
  const name = "Arthur Font";
  const [text, setText] = useState("");
  const [isTyping, setTyping] = useState(true);

  useEffect(() => {
    let timeout = setTimeout(() => {
      if (isTyping && name !== text) {
        setText(name.slice(0, text.length + 1));
      }
      else if (isTyping && name === text) {
        sleep(2000).then(()=> { setTyping(false); })
      }
      else {
        setText(name.slice(0, text.length - 1));
        if (text.length <= 1) { setTyping(true); }
      }
    }, 100);
    return () => clearTimeout(timeout);
  }, [text, isTyping]);

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  return (
    <div className='i'>
        <div className="i-left">
            <div className="i-left-wrapper">
                <h2 className="i-intro">Hello, my name is</h2>
                <h1 className="i-name">{text}</h1>
                <div className="i-title">
                    <div className="i-title-wrapper">
                        <div className="i-title-item">Software Engineer</div>
                        <div className="i-title-item">Full Stack Developer</div>
                        <div className="i-title-item">Cloud Engineer</div>
                        <div className="i-title-item">Data Scientist</div>
                    </div>
                </div>
                <p className="i-desc">I design and develop modern websites for every kind of customers, 
                especially landing pages and online stores.
                </p>
            </div>
        </div>
        <div className="i-right">
            <div className="i-bg"></div>
            <img src={Me} alt="" className="i-img" />
        </div>
    </div>
  )
}

export default Intro;