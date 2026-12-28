import { Link } from "react-router-dom";
import { DEVELOPER } from "../constants/developer";

const Footer = () => {
  return (
    <footer className="bg-white border-top py-5 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <h4 className="fw-bold text-success">AgriQuiz</h4>

            <p className="text-secondary lh-lg">
              An independent educational platform dedicated to agriculture
              learning and competitive examination preparation.
            </p>

            <p className="small text-secondary">Learn. Practice. Progress.</p>
          </div>

          <div className="col-6 col-md-3">
            <h6 className="fw-bold mb-3">Quick Links</h6>

            <div className="d-flex flex-column gap-2">
              <Link className="footer-link" to="/">
                Home
              </Link>

              <Link className="footer-link" to="/privacy-policy">
                Privacy Policy
              </Link>

              <Link className="footer-link" to="/terms">
                Terms of Service
              </Link>

              <Link className="footer-link" to="/delete-account">
                Delete Account
              </Link>
            </div>
          </div>

          <div className="col-6 col-md-4">
            <h6 className="fw-bold mb-3">Support</h6>

            <p className="small text-secondary mb-2">
              Developed by {DEVELOPER.name}
            </p>

            <a
              className="footer-link text-break"
              href={`mailto:${DEVELOPER.email}`}
            >
              {DEVELOPER.email}
            </a>

            <p className="small text-secondary mt-2">{DEVELOPER.address}</p>

            <Link className="footer-link" to="/contact">
              Contact Us
            </Link>
          </div>
        </div>

        <hr className="my-4" />

        <p className="text-center small text-secondary mb-0">
          © {new Date().getFullYear()} AgriQuiz. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
