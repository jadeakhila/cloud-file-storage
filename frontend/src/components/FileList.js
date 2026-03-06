import React, { useEffect, useState } from "react";
import axios from "axios";

function FileList() {

  const [files, setFiles] = useState([]);
  const [search, setSearch] = useState("");

  const fetchFiles = () => {

    axios.get("http://localhost:5000/files")
      .then(res => setFiles(res.data))
      .catch(err => console.error(err));

  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const deleteFile = async (name) => {

    await axios.delete(`http://localhost:5000/delete/${name}`);

    fetchFiles();

  };

  const getFileIcon = (file) => {

    if (file.match(/\.(jpg|jpeg|png|gif)$/))
      return <i className="bi bi-image text-primary fs-4"></i>;

    if (file.match(/\.(pdf)$/))
      return <i className="bi bi-file-earmark-pdf text-danger fs-4"></i>;

    if (file.match(/\.(doc|docx)$/))
      return <i className="bi bi-file-earmark-word text-primary fs-4"></i>;

    return <i className="bi bi-file-earmark fs-4"></i>;

  };

  const filteredFiles = files.filter((file) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div>

      <h4 className="mb-3">Uploaded Files</h4>

      <input
        type="text"
        placeholder="Search files..."
        className="form-control mb-3"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Total Files: {filteredFiles.length}</p>

      <table className="table table-hover">

        <thead>

          <tr>

            <th>Type</th>
            <th>File Name</th>
            <th>Open</th>
            <th>Download</th>
            <th>Delete</th>

          </tr>

        </thead>

        <tbody>

          {filteredFiles.map((file, index) => (

            <tr key={index}>

              <td>{getFileIcon(file)}</td>

              <td>{file}</td>

              <td>

                <a
                  className="btn btn-primary btn-sm"
                  href={`http://localhost:5000/uploads/${file}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Preview
                </a>

              </td>

              <td>

                <a
                  className="btn btn-success btn-sm"
                  href={`http://localhost:5000/download/${file}`}
                >
                  Download
                </a>

              </td>

              <td>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteFile(file)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default FileList;