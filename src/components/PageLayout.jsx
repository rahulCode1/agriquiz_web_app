import { useEffect } from "react";

const PageLayout = ({ title, description, children }) => {
  useEffect(() => {
    document.title = `${title} | AgriQuiz`;
  }, [title]);

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-9">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4 p-md-5 legal-content">
              <span className="text-success fw-semibold small text-uppercase">
                AgriQuiz
              </span>

              <h1 className="display-6 fw-bold mt-2 mb-3">{title}</h1>

              {description && (
                <p className="text-secondary lead fs-6">{description}</p>
              )}

              <hr className="my-4" />

              {children}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PageLayout;
