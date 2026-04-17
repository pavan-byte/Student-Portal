import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav>
            <Link to= "/">Home</Link>
            <Link to= "/AddStudent">AddStudent</Link>
            <Link to= "Student">Student</Link>
        </nav>
    )
}
export default Navbar;