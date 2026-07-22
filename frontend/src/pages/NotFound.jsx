import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container text-center mt-5">

      <h1 className="display-1">404</h1>

      <h3>Oops! Page Not Found</h3>

      <p>
        The page you are looking for does not exist.
      </p>

      <Link
        to="/dashboard"
        className="btn btn-primary"
      >
        Go to Dashboard
      </Link>

    </div>
  );
}

export default NotFound;