import { Link } from "react-router-dom";

function DoneStep() {
  return (
    <div className="cms-auth-form">
      <h1>Password updated</h1>
      <p className="cms-muted">Your password has been changed. Sign in with your new password.</p>
      <Link to="/admin/login" className="cms-button is-primary">Back to login</Link>
    </div>
  );
}

export default DoneStep;
