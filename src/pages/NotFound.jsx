import { Link } from "react-router";

function NotFound() {
  return (
    <div className="status">
      <h1 className="big">404</h1>
      <p>Sorry, this page does not exist.</p>
      <Link to="/" className="btn">
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;
