import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getOneRequest, updateOneRequest } from "../../services/requestService";

const UpdateRequest = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();

  const [formData, setFormData] = useState({
    requestType: "",
    description: "",
    attachment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const loadData = async () => {
    try {
      const request = await getOneRequest(requestId);

      setFormData({
        requestType: request.requestType,
        description: request.description,
        attachment: request.attachment || "",
      });
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const response = await updateOneRequest(requestId, formData);
      navigate("/requests/my-requests");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h1>Update Request</h1>
      {error}

      <form onSubmit={handleSubmit}>
        <label htmlFor="requestType">Request Type:</label>
        <select
          name="requestType"
          id="requestType"
          value={formData.requestType}
          onChange={handleChange}
        >
          <option value="">------------</option>
          <option value="annual-leave">Annual Leave</option>
          <option value="sick-leave">Sick Leave</option>
          <option value="salary-increase">Salary Increase</option>
          <option value="other">Other</option>
        </select>

        <label htmlFor="description">Description:</label>
        <input
          type="text"
          name="description"
          id="description"
          value={formData.description}
          onChange={handleChange}
        />

        <button>Edit Request</button>
      </form>
    </div>
  );
};

export default UpdateRequest;
