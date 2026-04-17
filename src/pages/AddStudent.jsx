import { useState } from "react";

function AddStudent(){

    const [ Name, SetName ] = useState("");
    const [ Marks, SetMarks ] = useState("");
    const [ Error, ErrorMsg ] = useState([]);

    function handleSubmit(event){
        event.preventDefault();

        if(Name === "" || Marks === "" ){
            alert("All fields are required")
        }
        
        const Student ={
            Name:Name,
            Marks:Number(Marks)
        };
        const existing = JSON.parse(localStorage.getItem("Students")) || [];
        localStorage.setItem("Students",JSON.stringify(...existing,Student))

        SetName();
        SetMarks();
        ErrorMsg();
        alert("Student Added Successfully");
    }

    return(
        <div className="Card">
            <h2>Add Student</h2>
            <form onSubmit={ handleSubmit }>
                <input
                type="name"
                value={Name}
                placeholder="Enter student Name"
                onChange = {(e)=> SetName(e.target.value)}
                ></input>
                <br></br>
                <br></br>

                <input
                type="number"
                value={Marks}
                placeholder="Enter student Marks"
                onChange={(e)=>SetMarks(e.target.value)}
                ></input>
            </form>
            <button type="submt">Add</button>
        </div>
    )
}
export default AddStudent;