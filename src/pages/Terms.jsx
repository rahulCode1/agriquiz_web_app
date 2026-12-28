import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { DEVELOPER } from "../constants/developer";

const Terms = () => {
  return (
    <PageLayout
      title="Terms of Service"
      description="Please read these terms before using the AgriQuiz application."
    >
      <p className="small text-secondary">
        Effective date: December 28, 2026
      </p>

      <section>
        <h2>1. Acceptance of Terms</h2>

        <p>
          By accessing or using AgriQuiz, you agree to
          these Terms of Service and our{" "}
          <Link
            to="/privacy-policy"
            className="text-success"
          >
            Privacy Policy
          </Link>.
        </p>

        <p>
          If you do not agree with these terms, please
          discontinue using the application.
        </p>
      </section>

      <section>
        <h2>2. About AgriQuiz</h2>

        <p>
          AgriQuiz is an independent educational
          application developed by {DEVELOPER.name}
          to support agriculture education, knowledge
          development and competitive examination
          preparation.
        </p>

        <p>
          The application provides practice questions
          and educational content intended to help
          users improve their subject knowledge.
        </p>
      </section>

      <section>
        <h2>3. Educational Content and Sources</h2>

        <p>
          AgriQuiz develops and selects educational
          questions using recognized academic references
          and examination-related materials, including:
        </p>

        <ul>
          <li>
            National Council of Educational Research
            and Training (NCERT) textbooks and
            educational references.
          </li>

          <li>
            Central Board of Secondary Education
            (CBSE) educational materials.
          </li>

          <li>
            Previous-year competitive examination
            question papers.
          </li>

          <li>
            Questions contributed by professors and
            experienced subject educators.
          </li>

          <li>
            Other reliable academic and educational
            references.
          </li>
        </ul>

        <p>
          Our questions undergo multiple rounds of
          review to improve their accuracy, clarity
          and educational relevance.
        </p>
      </section>

      <section>
        <h2>4. Content Accuracy</h2>

        <p>
          Although we make reasonable efforts to
          provide accurate and reliable questions,
          answers and educational information,
          occasional errors or outdated information
          may occur.
        </p>

        <p>
          Users are encouraged to consult official
          textbooks, examination notifications and
          authoritative educational references when
          necessary.
        </p>

        <p>
          If you identify an incorrect question,
          answer or explanation, please report it
          through our{" "}
          <Link to="/contact" className="text-success">
            Contact page
          </Link>.
        </p>
      </section>

      <section>
        <h2>5. Independent Application Disclaimer</h2>

        <div className="alert alert-light border">
          <p className="mb-0">
            AgriQuiz is not an official government
            application and is not affiliated with,
            endorsed by or sponsored by NCERT, CBSE,
            any government department, university or
            examination conducting authority.
          </p>
        </div>

        <p>
          References to educational institutions,
          examinations and organizations are used
          for informational and educational purposes.
        </p>

        <p>
          For official examination schedules,
          eligibility criteria, notifications and
          results, users should consult the respective
          official authorities.
        </p>
      </section>

      <section>
        <h2>6. User Accounts</h2>

        <p>
          AgriQuiz uses Google Sign-In for account
          authentication.
        </p>

        <p>
          You are responsible for maintaining the
          security of your Google account and for
          activities performed through your
          AgriQuiz account.
        </p>

        <p>
          You must not impersonate another person or
          attempt to access another user's account
          without authorization.
        </p>
      </section>

      <section>
        <h2>7. Acceptable Use</h2>

        <p>
          Users agree to use AgriQuiz for lawful
          educational and personal learning purposes.
        </p>

        <p>Users must not:</p>

        <ul>
          <li>Attempt unauthorized access to our systems.</li>
          <li>Interfere with application functionality.</li>
          <li>Introduce malicious software or harmful code.</li>
          <li>Misuse another user's personal information.</li>
          <li>
            Scrape or redistribute protected content
            without appropriate authorization.
          </li>
        </ul>
      </section>

      <section>
        <h2>8. Intellectual Property</h2>

        <p>
          Original AgriQuiz branding, application
          design, software and independently created
          educational content are protected by
          applicable intellectual property laws.
        </p>

        <p>
          Third-party educational materials,
          examination questions, trademarks and
          references remain subject to the rights
          of their respective owners.
        </p>

        <p>
          AgriQuiz does not claim ownership of
          third-party educational materials merely
          because they are referenced in the application.
        </p>

        <p>
          Rights holders who believe that content
          infringes their intellectual property rights
          may contact us for review and appropriate action.
        </p>
      </section>

      <section>
        <h2>9. No Guarantee of Examination Success</h2>

        <p>
          AgriQuiz is intended to supplement learning
          and examination preparation. Using the
          application does not guarantee examination
          success, selection, employment, admission
          or any particular academic result.
        </p>
      </section>

      <section>
        <h2>10. Account Deletion</h2>

        <p>
          Users may request deletion of their account
          and associated personal information at
          any time.
        </p>

        <p>
          Account deletion can be initiated within
          the application or through our{" "}
          <Link
            to="/delete-account"
            className="text-success"
          >
            Account Deletion page
          </Link>.
        </p>
      </section>

      <section>
        <h2>11. Application Availability</h2>

        <p>
          We may update, improve, modify or temporarily
          suspend application features for maintenance,
          security or operational reasons.
        </p>

        <p>
          We do not guarantee uninterrupted or
          error-free availability of the application.
        </p>
      </section>

      <section>
        <h2>12. Limitation of Liability</h2>

        <p>
          To the extent permitted by applicable law,
          AgriQuiz is provided on an "as available"
          basis for educational purposes.
        </p>

        <p>
          Users are responsible for independently
          verifying important educational and
          examination-related information.
          Nothing in these terms limits rights or
          remedies that cannot lawfully be excluded.
        </p>
      </section>

      <section>
        <h2>13. Governing Law</h2>

        <p>
          These Terms of Service are governed by
          applicable laws of India, without limiting
          any mandatory consumer protections available
          to users under applicable law.
        </p>
      </section>

      <section>
        <h2>14. Changes to These Terms</h2>

        <p>
          We may revise these terms to reflect
          changes to the application or applicable
          legal requirements.
        </p>

        <p>
          Updated terms will be published on this
          page with a revised effective date.
        </p>
      </section>

      <section>
        <h2>15. Contact Us</h2>

        <p>
          For questions regarding these terms,
          educational content or application usage,
          please contact:
        </p>

        <div className="bg-light border rounded-3 p-4">
          <p className="mb-2">
            <strong>Developer:</strong> {DEVELOPER.name}
          </p>

          <p className="mb-2 text-break">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${DEVELOPER.email}`}>
              {DEVELOPER.email}
            </a>
          </p>

          <p className="mb-2">
            <strong>Phone:</strong> {DEVELOPER.phone}
          </p>

          <p className="mb-0">
            <strong>Address:</strong> {DEVELOPER.address}
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default Terms;