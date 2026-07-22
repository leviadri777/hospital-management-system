import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const [totalPatients, setTotalPatients] = useState(0);

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await api.get("patients/");

      console.log(response.data);

      // DRF Pagination Enabled
      if (response.data.results) {
        setTotalPatients(response.data.count);
      } else {
        setTotalPatients(response.data.length);
      }
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center">
        <h2>🏥 Hospital Dashboard</h2>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      <hr />

      <div className="row">
        <div className="col-md-4">
          <div className="card text-bg-primary mb-3">
            <div className="card-body text-center">
              <h5>Total Patients</h5>
              <h2>{totalPatients}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-success mb-3">
            <div className="card-body text-center">
              <h5>Total Doctors</h5>
              <h2>1</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-warning mb-3">
            <div className="card-body text-center">
              <h5>Appointments</h5>
              <h2>0</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4">
        <Link
          to="/patients"
          className="btn btn-primary me-2"
        >
          Manage Patients
        </Link>

        <Link
          to="/patients/add"
          className="btn btn-success"
        >
          Add Patient
        </Link>
        <Link
          to="/profile"
          className="btn btn-info ms-2"
        >
          My Profile
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;