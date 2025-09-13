
import React, { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "../style/CreateLeavePolicy.css";

const leaveTypes = [
  "Sick Leave",
  "Casual Leave",
  "Earned Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Bereavement Leave",
  "Study Leave",
  "Special Leave",
];

const CreateLeavePolicy = () => {
  const [selectedLeaves, setSelectedLeaves] = useState([]);
  const [description, setDescription] = useState("");

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectedLeaves([...selectedLeaves, value]);
    } else {
      setSelectedLeaves(selectedLeaves.filter((item) => item !== value));
    }
  };

  const handleExport = () => {
    const policyText = `Leave Policy:\n\nSelected Leave Types:\n${selectedLeaves.join(
      "\n"
    )}\n\nDescription:\n${description}`;
    const blob = new Blob([policyText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LeavePolicy.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
       <AdminSidebar>
 
    <div className="leave-policy-container">
      <h2>Create Leave Policy</h2>
      <div className="leave-form">
        <div className="checkbox-group">
          {leaveTypes.map((type, idx) => (
            <label key={idx}>
              <input
                type="checkbox"
                value={type}
                onChange={handleCheckboxChange}
              />
              {type}
            </label>
          ))}
        </div>
        <textarea
          className="description-box"
          rows="5"
          placeholder="Enter policy description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="policy-preview">
          <h4>Preview:</h4>
          <pre>
            Leave Types: {selectedLeaves.join(", ") || "None Selected"}
            {"\n\n"}Description: {description || "No description entered."}
          </pre>
        </div>
        <button onClick={handleExport} className="export-btn">
          Export Policy
        </button>
      </div>
    </div>
    </AdminSidebar>
 
  );
};

export default CreateLeavePolicy;
