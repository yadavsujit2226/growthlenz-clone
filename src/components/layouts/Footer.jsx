import React from "react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "./css/footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Column 1 */}
        <div className="col">
          <h4>INDUSTRIAL TRANSFORMATION</h4>
          <p>Asset Life Cycle</p>
          <p>Field Service Automation</p>
          <p>Knowledge Management</p>
          <p>Learning Management</p>

          <h4 className="mt">DIGITAL TRANSFORMATION</h4>
          <p>AI & Search Visibility</p>
          <p>Digital Experience Development</p>
          <p>Smart Lead Generation</p>
          <p>AI Hiring</p>
        </div>

        {/* Column 2 */}
        <div className="col">
          <h4>CONSULTING</h4>
          <p>Journey mapping & CX Consulting</p>
          <p>Digital Strategy Consulting</p>

          <h4 className="mt">INDUSTRIES</h4>
          <p>Cement</p>
          <p>Mining</p>
          <p>Pharmaceutical</p>
          <p>FMCG</p>
          <p>Energy & Fuel</p>
          <p>Electronics</p>
        </div>

        {/* Column 3 */}
        <div className="col">
          <h4>COMPANY</h4>
          <p>About</p>
          <p>Leadership</p>
          <p>Roadmap</p>
          <p>Careers</p>
          <p>Digital Sync360</p>
          <p>Case Studies</p>
        </div>

        {/* Column 4 (Logo + Contact) */}
        <div className="col last">
          <img
            src="/GrowthLenz-logo.jpg"
            alt="logo"
            className="logo"
          />

          <div className="contact">
            <p><MdEmail /> sales@growthlenz.com</p>
            <p>CHINA +41 798342562</p>
            <p>USA +1 (610) 390-4349</p>
            <p>INDIA +91 9384666900</p>
          </div>

          <div className="social">
            <span><FaLinkedinIn /></span>
            <span><FaXTwitter /></span>
            <span><FaFacebookF /></span>
            <span><FaInstagram /></span>
            <span><FaYoutube /></span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© 2025 GrowthLenz India Private Limited. All rights reserved.</p>
        <div className="links">
          <span>Privacy Policy</span>
          <span>Terms and Condition</span>
        </div>
      </div>
    </footer>
  );
}