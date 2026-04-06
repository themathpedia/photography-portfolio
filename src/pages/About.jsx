import portrait from '../assets/outdoor_portrait.png';

export default function About() {
  return (
    <div className="fade-in page-content about-page">
      <div className="about-layout">
        <div className="about-image-container">
          <img src={portrait} alt="Photographer portrait" className="about-image" />
        </div>
        <div className="about-text">
          <h1 className="hero-title">About Me</h1>
          <p className="about-lead">I am an outdoor and adventure photographer wandering the diverse landscapes of our beautiful planet.</p>
          <p className="about-desc">
            With over a decade of experience scaling peaks and traversing trails, my work seeks to capture the silent majesty of nature and the resilient spirit of those who explore it. Whether trailing through foggy woods or standing atop alpine ridges, my camera is my diary. 
          </p>
          
          <div className="contact-box">
            <h3>Let's Connect</h3>
            <p>Interested in prints or collaborating on a trek?</p>
            <a href="mailto:hello@example.com" className="contact-btn">Send a Message</a>
          </div>
        </div>
      </div>
    </div>
  );
}
