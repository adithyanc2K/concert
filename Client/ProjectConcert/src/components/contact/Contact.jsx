import React from "react";

function Contact() {
  return (
    <div id="contact" className="container py-5">
      <div className="row">
        {/* Left Section - Contact Info */}
        <div className="col-12 col-md-5 mb-4">
          <h1 className="fw-bold mb-3">Contact Us</h1>
          <p className="lead">
            Have questions, suggestions, or need help with your booking? We’re
            here for you! Reach out and let’s make your concert journey smooth
            and exciting. 🎶
          </p>

          <h5 className="mt-4">📍 Address</h5>
          <p>Beatrush HQ, MG Road, Kochi, Kerala, India</p>

          <h5>📞 Phone</h5>
          <p>+91 98765 43210</p>

          <h5>✉️ Email</h5>
          <p>support@beatrush.com</p>
        </div>

        {/* Right Section - Contact Form */}
        <div className="col-12 col-md-7">
          <div className="card shadow p-4">
            <h4 className="mb-3">Send us a Message</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-control" placeholder="Enter your name" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" placeholder="Enter your email" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea
                  className="form-control"
                  rows="4"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
