import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [nextPage, setNextPage] = useState(null);
  const [previousPage, setPreviousPage] = useState(null);

  useEffect(() => {
    fetchPatients();
  }, [search]);

  const fetchPatients = async (
    url = `patients/?search=${search}`
  ) => {
    try {
      const response = await api.get(
        url.replace(
          "http://127.0.0.1:8000/api/",
          ""
        )
      );

      console.log(response.data);

      if (response.data.results) {
        setPatients(response.data.results);
        setNextPage(response.data.next);
        setPreviousPage(response.data.previous);
      } else {
        setPatients(response.data);
      }
    } catch (error) {
      console.log(error.response?.data);
      alert("Unable to load patients");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`patients/${id}/`);

      alert("Patient Deleted Successfully!");

      fetchPatients();
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleNext = () => {
    if (nextPage) {
      fetchPatients(nextPage);
    }
  };

  const handlePrevious = () => {
    if (previousPage) {
      fetchPatients(previousPage);
    }
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">

      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Name, Disease or Phone"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Patients</h2>

        <Link
          to="/patients/add"
          className="btn btn-primary"
        >
          + Add Patient
        </Link>
      </div>

      <table className="table table-bordered table-hover">

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Disease</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {patients.length > 0 ? (
            patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.disease}</td>

                <td>
                  <Link
                    to={`/patients/edit/${patient.id}`}
                    className="btn btn-warning btn-sm"
                  >
                    Edit
                  </Link>

                  <button
                    className="btn btn-danger btn-sm ms-2"
                    onClick={() =>
                      handleDelete(patient.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="text-center"
              >
                No Patients Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

      <div className="d-flex justify-content-center mt-3">

        <button
          className="btn btn-secondary me-2"
          onClick={handlePrevious}
          disabled={!previousPage}
        >
          Previous
        </button>

        <button
          className="btn btn-secondary"
          onClick={handleNext}
          disabled={!nextPage}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default Patients;