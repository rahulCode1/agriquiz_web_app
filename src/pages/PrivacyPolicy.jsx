import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import { DEVELOPER } from "../constants/developer";

const PrivacyPolicy = () => {
  return (
    <PageLayout
      title="Privacy Policy"
      description="Learn how AgriQuiz collects, uses and protects your personal information."
    >
      <p className="small text-secondary">Effective date: December 28, 2026</p>

      <section>
        <h2>1. Introduction</h2>

        <p>
          AgriQuiz is an independently developed educational application
          operated by {DEVELOPER.name}. We respect your privacy and are
          committed to protecting your personal information.
        </p>

        <p>
          This Privacy Policy explains how information is collected, used,
          retained and deleted when you use AgriQuiz.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>

        <p>
          When you create an account using Google Sign-In, we collect the
          following personal information:
        </p>

        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Information</th>
                <th>Purpose</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Name</td>
                <td>Account identification</td>
              </tr>

              <tr>
                <td>Email address</td>
                <td>Authentication, account management and user support</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          AgriQuiz does not request access to your camera, microphone, contacts
          or device location.
        </p>

        <p>We do not request or store your Google account password.</p>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>

        <p>Your personal information is used for the following purposes:</p>

        <ul>
          <li>Creating and managing your AgriQuiz account.</li>
          <li>Authenticating your identity.</li>
          <li>Providing access to application features.</li>
          <li>Responding to support and deletion requests.</li>
          <li>Maintaining account security.</li>
        </ul>

        <p>
          We do not use your personal information for targeted advertising or
          sell it to advertisers.
        </p>
      </section>

      <section>
        <h2>4. Google Sign-In</h2>

        <p>
          AgriQuiz uses Google Sign-In as an authentication service. When you
          choose to sign in, Google provides authorized account information
          needed to authenticate you and manage your account.
        </p>

        <p>
          We use the information received through Google Sign-In only for the
          purposes described in this Privacy Policy.
        </p>

        <p>
          Google's authentication services are also subject to Google's own
          privacy practices.
        </p>

        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-success"
        >
          Read Google's Privacy Policy
        </a>
      </section>

      <section>
        <h2>5. Data Sharing</h2>

        <p>
          We do not sell, rent or trade your personal information. We do not
          disclose your personal information to advertisers, data brokers or
          unrelated third parties for their own purposes.
        </p>

        <p>
          Authentication, application hosting and database infrastructure may
          involve service providers processing information as necessary to
          operate AgriQuiz.
        </p>

        <p>
          Information may also be disclosed when required by applicable law or a
          valid legal obligation.
        </p>
      </section>

      <section>
        <h2>6. Data Security</h2>

        <p>
          We take reasonable measures to protect personal information against
          unauthorized access, alteration, disclosure and loss.
        </p>

        <p>
          We aim to maintain secure authentication, restricted database access
          and protected communication between the application and its backend
          services.
        </p>

        <p>
          However, no method of electronic transmission or storage can guarantee
          absolute security.
        </p>
      </section>

      <section>
        <h2>7. Data Retention</h2>

        <p>
          Personal information is retained while your AgriQuiz account remains
          active and as necessary to provide application services.
        </p>

        <p>
          When your account is deleted, your personal information and associated
          account data are removed, except where retention is required by
          applicable law.
        </p>
      </section>

      <section>
        <h2>8. Account and Data Deletion</h2>

        <p>
          You may request permanent deletion of your AgriQuiz account and
          associated personal information at any time.
        </p>

        <p>You can request deletion through:</p>

        <ul>
          <li>
            The Delete Account option available within the AgriQuiz application.
          </li>

          <li>
            Our public{" "}
            <Link to="/delete-account" className="text-success">
              Account Deletion page
            </Link>
            .
          </li>

          <li>
            Sending a request to{" "}
            <a
              className="text-success text-break"
              href={`mailto:${DEVELOPER.email}`}
            >
              {DEVELOPER.email}
            </a>
            .
          </li>
        </ul>

        <p>
          Account deletion is permanent and removes your name, email address and
          any other associated account data, subject to applicable legal
          retention requirements.
        </p>
      </section>

      <section>
        <h2>9. Children's Privacy</h2>

        <p>
          AgriQuiz is designed for agriculture learners and competitive
          examination aspirants. Users who are minors must use the application
          with parental or guardian consent where required by applicable law.
        </p>

        <p>
          Parents or guardians may contact us regarding the personal information
          of their children.
        </p>
      </section>

      <section>
        <h2>10. Your Privacy Rights</h2>

        <p>
          Subject to applicable law, you may request access to, correction of,
          or deletion of your personal information by contacting us.
        </p>
      </section>

      <section>
        <h2>11. Changes to This Privacy Policy</h2>

        <p>
          We may update this Privacy Policy to reflect changes in our services,
          data practices or applicable legal requirements.
        </p>

        <p>
          Updated versions will be published on this page with a revised
          effective date.
        </p>
      </section>

      <section>
        <h2>12. Contact Information</h2>

        <p>
          For privacy-related questions, concerns or requests, please contact:
        </p>

        <div className="bg-light border rounded-3 p-4">
          <p className="mb-2">
            <strong>Application:</strong> AgriQuiz
          </p>

          <p className="mb-2">
            <strong>Developer:</strong> {DEVELOPER.name}
          </p>

          <p className="mb-2 text-break">
            <strong>Email:</strong>{" "}
            <a href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a>
          </p>

          <p className="mb-2">
            <strong>Phone:</strong>{" "}
            <a href={`tel:${DEVELOPER.phone}`}>{DEVELOPER.phone}</a>
          </p>

          <p className="mb-0">
            <strong>Address:</strong> {DEVELOPER.address}
          </p>
        </div>
      </section>
    </PageLayout>
  );
};

export default PrivacyPolicy;
