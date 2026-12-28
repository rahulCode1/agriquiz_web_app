import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main className="container text-center py-5">
      <div className="py-5">
        <h1 className="display-1 fw-bold text-success">
          404
        </h1>

        <h2 className="fw-bold">Page Not Found</h2>

        <p className="text-secondary">
          The page you are looking for does not exist.
        </p>

        <Link to="/" className="btn btn-success px-4">
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;