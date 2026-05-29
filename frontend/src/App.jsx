import { useState } from "react";
import axios from "axios";

function App() {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const uploadImage = async () => {
    if (!image) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/upload",
        formData
      );

      alert(response.data.message);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Interior Designer</h1>

      <input type="file" onChange={handleImageChange} />

      <br />
      <br />

      <button onClick={uploadImage}>Upload Image</button>
    </div>
  );
}

export default App;