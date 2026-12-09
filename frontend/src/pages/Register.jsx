import {useState} from "react";
import {registerStudent} from "../services/StudentApi"; 

function Register() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        department: "",
        age: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await registerStudent(form);
            alert("Student registered successfully");
            setForm({
                name: "",
                email: "",
                department: "",
                age: ""
            });
        }catch(error){ 
            alert(error.response?.data?.message || "An error occurred");
        }
    };

    return (
        <div>
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>
                <input name="name"placeholder="Name" onChange={handleChange} required />
                <input name="email" placeholder="Email" onChange={handleChange} required />
                <input name="department" placeholder="Department" onChange={handleChange} required />
                <input name="age" type="number" placeholder="Age" onChange={handleChange} required />
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;     