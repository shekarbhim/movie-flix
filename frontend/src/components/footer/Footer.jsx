import "./Footer.css";
import facebookIcon from "../../assets/icons/facebook.svg";
import whatsappIcon from "../../assets/icons/whatsapp.svg";
import instagramIcon from "../../assets/icons/instagram.svg";
import twitterIcon from "../../assets/icons/twitter.svg";

const Footer = () => {
  return (
    <footer className="footer-container">
      <p className="footer-text">© 2025 Ramanasoft. All Rights Reserved.</p>
      <div className="social-icons">
        <a href="https://www.facebook.com/" target="_blank">
          <img src={facebookIcon} alt="Facebook" />
        </a>
        <a href="https://www.whatsapp.com/?lang=en" target="_blank">
          <img src={whatsappIcon} alt="WhatsApp" />
        </a>
        <a href="https://www.instagram.com/" target="_blank">
          <img src={instagramIcon} alt="Instagram" />
        </a>
        <a href="https://x.com/" target="_blank">
          <img src={twitterIcon} alt="Twitter" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
