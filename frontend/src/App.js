import React from "react";
import FileUpload from "./components/FileUpload";
import FileList from "./components/FileList";

function App() {

  return (

    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h1>Cloud File Storage Platform</h1>

      <FileUpload/>

      <FileList/>

    </div>

  );

}

export default App;