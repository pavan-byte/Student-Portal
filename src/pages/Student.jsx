import { useState, useEffect } from "react";
import StudentCard from "../components/StudentCard";

function Student() {

    const [ Student, setStudent ] = useState([]);

    useEffect(()=>{
        const data =JSON.parse(localStorage.getItem("student")) || []
        setStudent(data);
    },[]);
  return (
    <div>
      <h2>Student list</h2>
    </div>
  );
}

export default Student;