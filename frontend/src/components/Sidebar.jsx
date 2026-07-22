import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="list-group">

      <Link to="/" className="list-group-item list-group-item-action active">
        Dashboard
      </Link>

      <Link to="/patients" className="list-group-item list-group-item-action">
        Patients
      </Link>

      <Link to="/doctors" className="list-group-item list-group-item-action">
        Doctors
      </Link>

    </div>
  );
}

export default Sidebar;