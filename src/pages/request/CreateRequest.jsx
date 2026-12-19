import { useNavigate } from "react-router";
import { createOneRequest } from "../../services/requestService";
import { useState } from "react";

const CreateRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    requestType: "",
    description: "",
    attachment: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      const response = await createOneRequest(formData);
      navigate("/requests/my-requests");
    } catch (err) {
      setError(err?.response?.data?.message);
    }
  };

  return (
    <div>
      <h1>Create Request</h1>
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

        {/* <label htmlFor="attachment">Attachment:</label>
        <input
          type="file"
          name="attachment"
          id="attachment"
          value={formData.attachment}
          onChange={handleChange}
        /> */}

        <button>Create Request</button>
      </form>
    </div>
  );
};

export default CreateRequest;
