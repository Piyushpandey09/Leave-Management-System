import React, { useState, useEffect } from "react";
import "../style/UserProfile.css";
import UserSidebar from "../Sidebar/UserSidebar";
import { FaUserCircle } from "react-icons/fa";

function UserProfile() {
  // 🔰 Initial form fields
  const [formData, setFormData] = useState({
    userId: "",
    name: "",
    gmail: "",
    phone: "",
    post: "",
    address: "",
    qualification: "",
    fatherName: "",
    motherName: "",
    aadharId: "",
    panId: "",
    gender: "",
    maritalStatus: "",
    dob: "",
    profileImage: null,
  });

  const [preview, setPreview] = useState(null); // 👁️‍🗨️ For profile image preview
  const nonEditableFields = ["userId", "name", "gmail", "phone"]; // 🔒 Readonly fields

  const [showCardButton, setShowCardButton] = useState(false); // 🎯 Show "Get Card"
  const [showCard, setShowCard] = useState(false);             // 🪪 Show profile card popup
  const [cardData, setCardData] = useState(null);              // 📦 Card data from backend

  const loggedInUserId = localStorage.getItem("userId"); // 🔑 Get logged in user ID

  // ✅ Autofill initial form fields from user_registration table
  useEffect(() => {
    if (!loggedInUserId) return;

    fetch(`http://localhost:5001/api/user-registration/${loggedInUserId}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData((prev) => ({
          ...prev,
          userId: data.user_id || "",
          name: data.name || "",
          gmail: data.gmail_address || "",
          phone: data.mobile_number || "",
        }));
      })
      .catch((err) => console.error("Autofill error:", err));
  }, [loggedInUserId]);

  // ✅ Check if profile already exists → Show Get Card button after refresh
  useEffect(() => {
    if (!loggedInUserId) return;

    fetch(`http://localhost:5001/api/user-profile/${loggedInUserId}`)
      .then((res) => {
        if (!res.ok) return;
        return res.json();
      })
      .then((data) => {
        if (data) {
          setCardData(data);
          setShowCardButton(true);
        }
      })
      .catch((err) => console.error("Profile check error:", err));
  }, [loggedInUserId]);

  // 🔁 Handle input and image change
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profileImage") {
      const file = files[0];
      setFormData({ ...formData, profileImage: file });
      if (file) setPreview(URL.createObjectURL(file)); // 👁️ Preview image
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // ✅ Submit form to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const profileData = new FormData();
    for (let key in formData) {
      profileData.append(key, formData[key]);
    }

    try {
      const res = await fetch("http://localhost:5001/api/user-profile", {
        method: "POST",
        body: profileData,
      });

      if (res.ok) {
        alert("✅ Profile saved successfully!");
        setShowCardButton(true); // 🎯 Enable "Get Card"
      } else {
        const err = await res.json();
        alert("❌ Failed to save: " + err.error);
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert("❌ Something went wrong!");
    }
  };

  // 📥 Fetch user_profile data to show in Card
  const fetchUserProfileForCard = async () => {
    try {
      const res = await fetch(`http://localhost:5001/api/user-profile/${loggedInUserId}`);
      if (!res.ok) throw new Error("Failed to fetch profile data");

      const data = await res.json();
      setCardData(data);
      setShowCard(true); // 🧾 Show card
    } catch (err) {
      console.error("Fetch card error:", err);
      alert("❌ Failed to load card!");
    }
  };

  return (
    <UserSidebar>
      <div className="user-profile-container">
        <div className="profile-header-row">
          <h2 className="profile-heading">User Profile</h2>
          <div className="profile-avatar-section">
            <div className="profile-avatar-small">
              {preview ? (
                <img src={preview} alt="Profile Preview" />
              ) : (
                <FaUserCircle className="default-avatar-small" />
              )}
            </div>
          </div>
        </div>

        <hr className="profile-divider" />

        <form className="profile-form" onSubmit={handleSubmit}>
          {/* 🔁 All input fields */}
          {[
            { label: "User ID", name: "userId" },
            { label: "Name", name: "name" },
            { label: "Gmail", name: "gmail" },
            { label: "Phone Number", name: "phone" },
            { label: "Post", name: "post" },
            { label: "Address", name: "address" },
            { label: "Qualification", name: "qualification" },
            { label: "Father Name", name: "fatherName" },
            { label: "Mother Name", name: "motherName" },
            { label: "Aadhar ID", name: "aadharId" },
            { label: "Pan Card ID", name: "panId" },
            { label: "Gender", name: "gender" },
            { label: "Marital Status", name: "maritalStatus" },
            { label: "Date of Birth", name: "dob", type: "date" },
          ].map((field, index) => (
            <div className="form-group" key={index}>
              <label>{field.label}</label>
              <input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                readOnly={nonEditableFields.includes(field.name)} // 🔒 Lock fields
                className={nonEditableFields.includes(field.name) ? "readonly-input" : ""}
              />
            </div>
          ))}

          {/* 📤 Upload Profile Image */}
          <div className="form-group dob-upload-group">
            <label htmlFor="profileImage">Upload Profile Image</label>
            <input
              type="file"
              name="profileImage"
              id="profileImage"
              accept="image/*"
              onChange={handleChange}
            />
          </div>

          {/* 🎯 Buttons */}
          <div className="form-actions">
            <button type="submit" className="save-btn">
              Save Profile
            </button>

            {/* 🎯 Show "Get Card" if allowed */}
            {showCardButton && (
              <button
                type="button"
                className="get-card-btn"
                onClick={fetchUserProfileForCard}
              >
                Get Card
              </button>
            )}
          </div>
        </form>

        {/* 🧾 Card Popup */}
        {showCard && cardData && (
          <div className="card-popup">
            <div className="card-container">
              <div className="card-image">
                {cardData.profile_image ? (
                  <img
                    src={`http://localhost:5001/uploads/${cardData.profile_image}`}
                    alt="Profile"
                  />
                ) : (
                  <FaUserCircle className="default-avatar-large" />
                )}
              </div>

              <div className="card-details">
                {Object.entries(cardData).map(([key, value]) => {
                  if (key === "profile_image") return null;
                  return (
                    <p key={key}>
                      <strong>{key}:</strong> {value}
                    </p>
                  );
                })}
              </div>

              <button className="close-card-btn" onClick={() => setShowCard(false)}>
                Close Card
              </button>
            </div>
          </div>
        )}
      </div>
    </UserSidebar>
  );
}

export default UserProfile;
