import "./about.css"
import Surf from "../../img/surf.jpg"

const About = () => {
  return (
    <div className="a">
      <div className="a-left">
        <div className="a-card bg"></div>
        <div className="a-card">
          <img 
            src={Surf}
            alt="" className="a-img" />
        </div>
      </div>
      <div className="a-right">
        <h1 className="a-title">About Me</h1>
        <p className="a-sub">
          Software engineer passionate about soccer, tech and surf.
        </p>
        <p className="a-desc">
          - Bachelor of Computer Engineering at Universitat de Barcelona. <br></br>
          - Languages: Portuguese, Spanish, English and Catalan. <br></br>
          - Citzenship: &#x1f1e7;&#x1f1f7; | &#x1f1ea;&#x1f1e6; 
        </p>
      </div>
    </div>
  )
}

export default About;