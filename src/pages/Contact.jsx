import PageLayout from "../components/PageLayout";
import { DEVELOPER } from "../constants/developer";

const Contact = () => {
  const reportQuestionLink =
    `mailto:${DEVELOPER.email}` +
    `?subject=${encodeURIComponent(
      "AgriQuiz Question Correction Request"
    )}` +
    `&body=${encodeURIComponent(
      "Hello AgriQuiz Team,\n\n" +
        "I would like to report an issue with a question.\n\n" +
        "Question:\n\n" +
        "Current answer:\n\n" +
        "Suggested correct answer:\n\n" +
        "Reference or explanation:\n\n" +
        "Thank you."
    )}`;

  return (
    <PageLayout
      title="Contact & Support"
      description="We welcome your feedback, questions and suggestions to help improve AgriQuiz."
    >
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card border rounded-4 h-100">
            <div className="card-body p-4">
              <span className="text-success small fw-semibold">
                DEVELOPER
              </span>

              <h2 className="h4 fw-bold mt-2">
                {DEVELOPER.name}
              </h2>

              <p className="text-secondary">
                Independent Developer of AgriQuiz
              </p>

              <hr />

              <h3 className="h6 fw-bold">Email</h3>

              <a
                href={`mailto:${DEVELOPER.email}`}
                className="text-success text-break"
              >
                {DEVELOPER.email}
              </a>

              <h3 className="h6 fw-bold mt-4">
                Phone
              </h3>

              <a
                href={`tel:${DEVELOPER.phone}`}
                className="text-success"
              >
                {DEVELOPER.phone}
              </a>

              <h3 className="h6 fw-bold mt-4">
                Address
              </h3>

              <p className="text-secondary mb-0">
                {DEVELOPER.address}
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border rounded-4 h-100">
            <div className="card-body p-4">
              <span className="text-success small fw-semibold">
                USER SUPPORT
              </span>

              <h2 className="h4 fw-bold mt-2">
                How can we help?
              </h2>

              <p className="text-secondary">
                You can contact us regarding:
              </p>

              <ul className="text-secondary lh-lg ps-3">
                <li>Application-related issues</li>
                <li>Google Sign-In problems</li>
                <li>Privacy and account deletion</li>
                <li>Incorrect questions or answers</li>
                <li>Educational content suggestions</li>
                <li>Copyright-related concerns</li>
              </ul>

              <a
                href={`mailto:${DEVELOPER.email}?subject=AgriQuiz%20Support`}
                className="btn btn-success w-100"
              >
                Email Support
              </a>
            </div>
          </div>
        </div>

        <div className="col-12">
          <div className="card border-0 rounded-4 report-card">
            <div className="card-body p-4 p-md-5">
              <h2 className="h4 fw-bold">
                Found an incorrect question?
              </h2>

              <p className="text-secondary lh-lg">
                We carefully review our educational
                content, but we recognize that errors
                can occasionally occur.
              </p>

              <p className="text-secondary lh-lg">
                If you find an incorrect question,
                answer or explanation, please share
                the question details along with a
                reliable educational reference,
                if available.
              </p>

              <p className="text-secondary">
                Your feedback helps us improve the
                accuracy and quality of AgriQuiz.
              </p>

              <a
                href={reportQuestionLink}
                className="btn btn-outline-success"
              >
                Report a Question
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Contact;