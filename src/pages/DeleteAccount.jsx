const DeleteAccount = () => {
  const supportEmail = "rahul7497678@gmail.com";

  const subject = encodeURIComponent("AgriQuiz Account Deletion Request");

  const body = encodeURIComponent(
    "Hello AgriQuiz Team,\n\n" +
      "I would like to request the permanent deletion of my account and associated data.\n\n" +
      "Registered email address: \n\n" +
      "Thank you.",
  );

  return (
    <main className="min-vh-100 py-5" style={{ backgroundColor: "#F0F0EF" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4 p-md-5">
                <p className="fw-bold text-secondary mb-2">AgriQuiz</p>

                <h1 className="h2 fw-bold mb-3">Delete your account</h1>

                <p className="text-secondary lh-lg">
                  You have the right to request the permanent deletion of your
                  AgriQuiz account and associated personal data without
                  reinstalling the app.
                </p>

                <hr className="my-4" />

                <h2 className="h5 fw-bold">How to delete your account</h2>

                <p className="text-secondary">
                  Follow the steps below to submit your account deletion
                  request:
                </p>

                <ol className="text-secondary lh-lg ps-3">
                  <li>Click the Request Account Deletion button below.</li>
                  <li>
                    Send the email using your registered Google email address.
                  </li>
                  <li>
                    Our support team will verify your request and process your
                    account deletion.
                  </li>
                </ol>

                <div className="bg-light border rounded-3 p-3 p-md-4 my-4">
                  <h2 className="h6 fw-bold">Data that will be deleted</h2>

                  <ul className="text-secondary lh-lg mb-0 ps-3">
                    <li>Your name</li>
                    <li>Your email address</li>
                    <li>Your account information</li>
                    <li>Associated quiz progress and statistics, if stored</li>
                  </ul>
                </div>

                <h2 className="h5 fw-bold">Data retention</h2>

                <p className="text-secondary lh-lg">
                  Your account and associated personal data will be permanently
                  deleted after your request has been verified and processed,
                  except for any information we are legally required to retain.
                </p>

                <div className="alert alert-warning small my-4">
                  <strong>Important:</strong> Account deletion is permanent and
                  cannot be undone. You will lose access to your account and
                  associated quiz progress.
                </div>

                <a
                  href={`mailto:${supportEmail}?subject=${subject}&body=${body}`}
                  className="btn btn-dark w-100 py-3 rounded-3 fw-semibold"
                >
                  Request Account Deletion
                </a>

                <p className="text-center text-secondary small mt-3 mb-0">
                  Or contact us directly at{" "}
                  <a
                    href={`mailto:${supportEmail}`}
                    className="text-dark text-break"
                  >
                    {supportEmail}
                  </a>
                </p>

                <hr className="my-4" />

                <p className="text-center text-secondary small mb-0">
                  © {new Date().getFullYear()} AgriQuiz. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default DeleteAccount;
