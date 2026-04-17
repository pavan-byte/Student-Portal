function StudentCard(){
    return(
        <div className="Card">
            <h3>{Name}</h3>
            <p>
                Marks: {"Marks"} - {""}
                <span className={Marks >=40 ? "Pass" : "Fail"}>
                    {Marks >= 40 ? "Pass" : "Fail"}
                </span>
            </p>
        </div>
    )
}

export default StudentCard;