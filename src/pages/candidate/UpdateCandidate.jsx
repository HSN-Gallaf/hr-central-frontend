import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  getOneCandidate,
  updateOneCandidate,
} from "../../services/candidateService";
import "./candidates.css";

const UpdateCandidate = () => {
  const { candidateId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    cvImage: "",
    linkedinUrl: "",
  });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const response = await getOneCandidate(candidateId);
      setFormData({
        firstName: response.firstName || "",
        lastName: response.lastName || "",
        email: response.email || "",
        phone: response.phone || "",
        cvImage: response.cvImage || "",
        linkedinUrl: response.linkedinUrl || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      await updateOneCandidate(candidateId, formData);
      navigate(`/candidates/${candidateId}`);
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, [candidateId]);

  return (
    <main className="container page">
      <div className="candidate-page-header">
        <div>
          <h1>Update Candidate</h1>
          <p>Update candidate contact and profile details.</p>
        </div>

        <div className="candidate-header-actions">
          <Link to={`/candidates/${candidateId}`} className="btn-secondary">
            Back to Details
          </Link>
        </div>
      </div>

      <div className="candidate-form-card">
        <form className="candidate-form" onSubmit={handleSubmit}>
          {error && <p className="candidate-error">{error}</p>}

          <div className="candidate-form-section">
            <div className="candidate-section-header">
              <h2>Candidate Information</h2>
              <p>Edit the candidate&apos;s name, contact info, and links.</p>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  id="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  id="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="phone">Phone (8 digits)</label>
                <input
                  type="text"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="cvImage">CV Image / URL</label>
                <input
                  type="text"
                  name="cvImage"
                  id="cvImage"
                  value={formData.cvImage}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label htmlFor="linkedinUrl">LinkedIn URL</label>
                <input
                  type="text"
                  name="linkedinUrl"
                  id="linkedinUrl"
                  value={formData.linkedinUrl}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              Update Candidate
            </button>
          </div>
        </form>
      </div>
    </main>
  );
};

export default UpdateCandidate;
