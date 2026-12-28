import  { useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/agriquiz_branding_logo.png";

const FEATURES = [
  {
    number: "01",
    title: "Trusted Educational Sources",
    description:
      "Our questions are developed using established educational references, including NCERT textbooks, CBSE educational materials and previous-year examination papers.",
  },
  {
    number: "02",
    title: "Carefully Reviewed Questions",
    description:
      "Questions undergo multiple rounds of review to improve accuracy, clarity and relevance to competitive examinations.",
  },
  {
    number: "03",
    title: "Experienced Educators",
    description:
      "Selected questions are contributed by professors and experienced subject educators with years of teaching and academic experience.",
  },
  {
    number: "04",
    title: "Focused Exam Preparation",
    description:
      "Strengthen your agriculture knowledge through multiple-choice questions designed to support regular practice and conceptual understanding.",
  },
];

const Home = () => {
  useEffect(() => {
    document.title = "AgriQuiz | Agriculture Exam Preparation";
  }, []);

  return (
    <main>
      {/* Hero section */}

      <section className="hero-section py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge rounded-pill text-bg-success px-3 py-2 mb-3">
                Agriculture Education
              </span>

              <h1 className="display-4 fw-bold hero-title">
                Build knowledge.
                <br />
                <span className="text-success">
                  Grow your future.
                </span>
              </h1>

              <p className="lead text-secondary lh-lg mt-4">
                AgriQuiz helps agriculture students and
                competitive examination aspirants strengthen
                their knowledge through carefully selected
                and reviewed practice questions.
              </p>

              <p className="text-secondary lh-lg">
                Learn from trusted educational references,
                previous-year questions and the knowledge
                of experienced subject educators.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link
                  to="/contact"
                  className="btn btn-success btn-lg px-4"
                >
                  Contact Us
                </Link>

                <Link
                  to="/privacy-policy"
                  className="btn btn-outline-success btn-lg px-4"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <div className="col-lg-5 text-center">
              <img
                src={logo}
                alt="AgriQuiz agriculture learning application"
                className="img-fluid hero-logo rounded-5 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About section */}

      <section className="bg-white py-5">
        <div className="container py-lg-4">
          <div className="text-center mx-auto section-heading">
            <span className="text-success fw-semibold text-uppercase small">
              About AgriQuiz
            </span>

            <h2 className="fw-bold display-6 mt-2">
              Learn with confidence
            </h2>

            <p className="text-secondary lh-lg">
              Our goal is to make agriculture education
              accessible, meaningful and practice-oriented
              for students and examination aspirants.
            </p>
          </div>

          <div className="row g-4 mt-3">
            {FEATURES.map((feature) => (
              <div
                className="col-12 col-md-6 col-lg-3"
                key={feature.number}
              >
                <div className="card h-100 feature-card rounded-4">
                  <div className="card-body p-4">
                    <div className="feature-number mb-4">
                      {feature.number}
                    </div>

                    <h3 className="h5 fw-bold">
                      {feature.title}
                    </h3>

                    <p className="text-secondary lh-lg mb-0">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality section */}

      <section className="container py-5">
        <div className="row g-4 align-items-stretch">
          <div className="col-md-6">
            <div className="card border-0 rounded-4 shadow-sm h-100">
              <div className="card-body p-4 p-lg-5">
                <h2 className="h3 fw-bold">
                  Our commitment to quality
                </h2>

                <p className="text-secondary lh-lg mt-3">
                  We aim to provide reliable educational
                  content by selecting questions from
                  recognized academic references and
                  reviewing answers for accuracy.
                </p>

                <ul className="text-secondary lh-lg ps-3">
                  <li>NCERT textbooks and references</li>
                  <li>CBSE educational materials</li>
                  <li>Previous-year examination papers</li>
                  <li>Questions from experienced educators</li>
                  <li>Multiple rounds of question review</li>
                </ul>

                <p className="small text-secondary mb-0">
                  If you find an incorrect question or answer,
                  please contact us so we can review it.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 rounded-4 shadow-sm h-100">
              <div className="card-body p-4 p-lg-5">
                <h2 className="h3 fw-bold">
                  Your privacy matters
                </h2>

                <p className="text-secondary lh-lg mt-3">
                  AgriQuiz uses Google Sign-In to simplify
                  account access. We collect your name and
                  email address for account management.
                </p>

                <ul className="text-secondary lh-lg ps-3">
                  <li>Minimal personal information</li>
                  <li>No sale of personal information</li>
                  <li>No sharing for advertising purposes</li>
                  <li>No camera or location features</li>
                  <li>Account deletion available at any time</li>
                </ul>

                <Link
                  to="/privacy-policy"
                  className="btn btn-outline-success"
                >
                  Learn about our privacy practices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}

      <section className="container pb-5">
        <div className="border rounded-4 bg-white p-4">
          <h2 className="h6 fw-bold">
            Independent Educational Platform
          </h2>

          <p className="small text-secondary lh-lg mb-0">
            AgriQuiz is an independently developed
            educational application. It is not affiliated
            with, endorsed by, or officially associated
            with NCERT, CBSE, any government department
            or examination conducting authority.
            References to educational organizations and
            examinations are for informational and
            educational purposes only.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;