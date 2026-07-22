import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Profile() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get("profile/");
      setProfile(response.data);
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow">

        <div className="card-header bg-primary text-white">
          <h3>Doctor Profile</h3>
        </div>

        <div className="card-body">

          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Phone:</strong> {profile.phone}</p>
          <p><strong>Specialization:</strong> {profile.specialization}</p>
          <p><strong>Qualification:</strong> {profile.qualification}</p>
          <p><strong>Experience:</strong> {profile.experience} Years</p>
          <p><strong>Gender:</strong> {profile.gender}</p>
          <p><strong>Date of Birth:</strong> {profile.date_of_birth}</p>
          <p><strong>Address:</strong> {profile.address}</p>

          {profile.photo && (
            <img
              src={`http://127.0.0.1:8000${profile.photo}`}
              alt="Doctor"
              width="150"
              className="img-thumbnail mb-3"
            />
          )}

          <br />

          <Link
            to="/dashboard"
            className="btn btn-secondary"
          >
            Back to Dashboard
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Profile;