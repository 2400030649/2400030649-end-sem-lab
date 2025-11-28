import React, { useState, useEffect } from "react";
import "./ImageUploader.css";

function ImageUploader() {
  const [image, setImage] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("profileImage");
    if (saved) setImage(saved);
  }, []);

  // Handle upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = (event) => {
        setImage(event.target.result);
        localStorage.setItem("profileImage", event.target.result);
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="upload-container">
      <h2>Upload Profile Picture</h2>

      <input type="file" accept="image/*" onChange={handleImageChange} />

      {image && <img src={image} alt="Preview" className="preview" />}
    </div>
  );
}

export default ImageUploader;
