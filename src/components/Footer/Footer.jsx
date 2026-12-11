import React from 'react'
import "./Footer.css"
import youtube_icon  from "../../assets/youtube_icon.png"
import twitter_icon  from "../../assets/twitter_icon.png"
import instagram_icon  from "../../assets/instagram_icon.png"
import facebook_icon  from "../../assets/facebook_icon.png"

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={youtube_icon} alt="" />
        <img src={twitter_icon} alt="" />
        <img src={instagram_icon} alt="" />
        <img src={facebook_icon} alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Gift Cards</li>
        <li>Investor Relations</li>
        <li>Netflix Shop</li>
        <li>Privacy</li>
        <li>Cookie Preferences</li>
        <li>Contact Us</li>
        <li>Ad Choices</li>
        <li>Help Center</li>
        <li>Media Center</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Legal Notices</li>
        <li>Corporate Information</li>
        <br />
        <li>Do Not Sell or Share My Personal Information</li>
      </ul>
      <p className='copyright-text'>&copy; 1997-2026 Netflix, Inc.</p>
    </div>
  )
}

export default Footer
