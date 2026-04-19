import React from 'react';

export const Contact = () => {
  return (
    <div className="main-container">
      <div className="content-wrapper">
        
        {/* Left Side: Text Content */}
        <div className="text-section">
          <h1 className="main-title">
            Ready to strengthen reliability and accelerate transformation?
          </h1>
          <p className="sub-text">
            Speak with our team to discuss your operational priorities and a practical roadmap.
          </p>
          <button className="cta-button">Schedule a call</button>
        </div>

        {/* Right Side: Form Card */}
        <div className="form-card">
          <h2 className="form-title">Send Us Message</h2>
          
          <form className="contact-form">
            <div className="input-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>

            <div className="input-group">
              <label>Company</label>
              <input type="text" placeholder="Your Company" />
            </div>

            <div className="row">
              <div className="input-group">
                <label>Role</label>
                <input type="text" placeholder="e.g. Maintenance Head" />
              </div>
              <div className="input-group">
                <label>Email</label>
                <input type="email" placeholder="you@company.com" />
              </div>
            </div>

            <div className="input-group">
              <label>Biggest challenge right now</label>
              <textarea 
                rows="4" 
                placeholder="Tell us briefly about your asset performance challenges..."
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              Submit enquiry
            </button>
          </form>
        </div>

      </div>
      
      {/* Small Scroll Up Button at bottom right */}
      <div className="scroll-up">
        <span>▲</span>
      </div>
    </div>
  );
};