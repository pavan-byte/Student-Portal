import { Routes,Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import Home from "./pages/Home";
import AddStudent from "./pages/AddStudent";
import Student from "./pages/Student";

function App(){
  return(
    <>
    <Navbar />
    <div className="Container">
      <Routes>
        <Route path = "/" element={<Home />} />
        <Route path = "/AddStudent" element={<AddStudent />} />
        <Route path = "/Student" element= {<Student />} />
      </Routes>
    </div>
    </>
  )
}

export default App;