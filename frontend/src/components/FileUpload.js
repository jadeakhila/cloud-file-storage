import React, { useState } from "react";
import axios from "axios";
import { useDropzone } from "react-dropzone";

function FileUpload() {

  const [progress, setProgress] = useState(0);

  const uploadFile = async (file) => {

    const formData = new FormData();
    formData.append("file", file);

    try {

      await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          onUploadProgress: (progressEvent) => {

            const percent = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );

            setProgress(percent);

          }
        }
      );

      alert("File uploaded successfully");

      setProgress(0);

      window.location.reload();

    } catch (error) {

      console.error(error);

    }

  };

  const onDrop = (acceptedFiles) => {

    uploadFile(acceptedFiles[0]);

  };

  const { getRootProps, getInputProps } = useDropzone({ onDrop });

  return (

    <div>

      <h4 className="mb-3">Upload File</h4>

      <div
        {...getRootProps()}
        style={{
          border: "2px dashed gray",
          padding: "40px",
          textAlign: "center",
          cursor: "pointer"
        }}
      >

        <input {...getInputProps()} />

        <p>Drag & Drop files here or click to upload</p>

      </div>

      {progress > 0 && (

        <div className="progress mt-3">

          <div
            className="progress-bar"
            role="progressbar"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>

        </div>

      )}

    </div>

  );

}

export default FileUpload;