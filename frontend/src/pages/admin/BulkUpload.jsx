import { useState } from "react";
import axios from "axios";

export default function BulkUpload() {

  const [file, setFile] = useState(null);

  const uploadFile = async () => {

    const formData = new FormData();
    formData.append("file", file);
    formData.append("schoolId", "SCHOOL_001");

    const res = await axios.post(
      "http://localhost:5000/api/bulk/students",
      formData
    );

    alert(res.data.message);
  };

  return (
    <div>
      <h2>Bulk Student Upload</h2>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={uploadFile}>
        Upload Students
      </button>
    </div>
  );
}