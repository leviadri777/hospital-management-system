import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function AddPatient() {

    const navigate = useNavigate();

    const [patient, setPatient] = useState({
        name: "",
        age: "",
        gender: "",
        phone: "",
        disease: "",
        address: "",
    });

    const handleChange = (e) => {
        setPatient({
            ...patient,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await api.post("patients/", patient);

            alert("Patient Added Successfully");

            navigate("/patients");

        } catch (error) {

            console.log(error.response?.data || error.message);

        }
    };

    return (

        <div className="container mt-4">

            <h2>Add Patient</h2>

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

                    <select
                        name="gender"
                        className="form-control"
                        value={patient.gender}
                        onChange={handleChange}
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                    </select>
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

                <div className="mb-3">
                    <label>Address</label>

                    <textarea
                        name="address"
                        className="form-control"
                        value={patient.address}
                        onChange={handleChange}
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="btn btn-success"
                >
                    Save Patient
                </button>

            </form>

        </div>

    );
}

export default AddPatient;