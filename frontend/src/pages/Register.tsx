import { useState } from "react"
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function Reguster({ setUser }: any) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const navigate = useNavigate();

    const registerAction = async (formData: FormData) => {
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                { name, email, password },
                { withCredentials: true }
            )
            console.log("Logged in as ", response.data.user.name);
            setUser(response.data.user);
            navigate("/");
        } catch (err) {
            setError(`Registration failed: ${err}`);
        }
    }


    return (
        <>
            <p>{ error }</p>
            <form action={registerAction}>
                <input type="text" placeholder="name" name="name" value={form.name} onChange={
                    (e) => setForm({...form, name: e.target.value})
                }/>

                <input required type="email" placeholder="email" name="email" value={form.email} onChange={
                    (e) => setForm({...form, email: e.target.value})
                }/>

                <input required type="password" placeholder="password" name="password" value={form.password} onChange={
                    (e) => setForm({...form, password: e.target.value})
                }/>

                <button type="submit">Log in</button>
            </form>
        </>
    )
}