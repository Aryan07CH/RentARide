import React from "react";
import { Container } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <Container>
        <div className="d-flex align-items-center justify-content-between text-center">

          {/* LEFT */}
          <div className="text-start flex-fill">
            <h5 className="fw-bold mb-1">RentARide</h5>
            <small>Your trusted vehicle rental platform</small>
          </div>

          {/* CENTER */}
          <div className="flex-fill text-center">
            <small>© 2026 RentARide. All rights reserved.</small>
            <br />
            <small>Developed for CDAC Academic Project</small>
          </div>

          {/* RIGHT */}
          <div className="text-end flex-fill">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white mx-2"
              aria-label="Facebook"
            >
              <i className="bi bi-facebook fs-5"></i>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white mx-2"
              aria-label="Twitter"
            >
              <i className="bi bi-twitter-x fs-5"></i>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white mx-2"
              aria-label="Instagram"
            >
              <i className="bi bi-instagram fs-5"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white mx-2"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin fs-5"></i>
            </a>
          </div>

        </div>
      </Container>
    </footer>
  );
};

export default Footer;
