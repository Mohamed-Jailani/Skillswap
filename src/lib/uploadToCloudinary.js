// src/lib/uploadToCloudinary.js
export const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "skillSwapUpload"); // your unsigned preset name
  
    const res = await fetch("https://api.cloudinary.com/v1_1/ddxwoqfaj/image/upload", {
      method: "POST",
      body: formData,
    });
  
    const data = await res.json();
    return data.secure_url; // ✅ usable image URL
  };
  