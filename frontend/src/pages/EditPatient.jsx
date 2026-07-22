import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

function EditPatient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    disease: "",
  });

  useEffect(() => {
    fetchPatient();
  }, []);

  const fetchPatient = async () => {
    try {
      const response = await api.get(`patients/${id}/`);

      setPatient(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`patients/${id}/`, patient);

      alert("Patient Updated Successfully!");

      navigate("/patients");
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Patient</h2>

      <form onSubmit={handleSubmit}>

        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            name="name"
            className="form-control"
            value={patient.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Age</label>
          <input
            type="number"
            name="age"
            className="form-control"
            value={patient.age}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Gender</label>
          <input
            type="text"
            name="gender"
            className="form-control"
            value={patient.gender}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            className="form-control"
            value={patient.phone}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label>Disease</label>
          <input
            type="text"
            name="disease"
            className="form-control"
            value={patient.disease}
            onChange={handleChange}
          />
        </div>

        <button
          type="submit"
          className="btn btn-success"
        >
          Update Patient
        </button>

      </form>
    </div>
  );
}

export default EditPatient;