import { useState } from "react";

import {
    useNavigate,
    Link
} from "react-router-dom";

import { loginStudent } from "../services/StudentApi";

import { Button } from "@/components/ui/button";


function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();


    const handleLogin = async (e) => {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            const response = await loginStudent({
                email,
                password
            });

            console.log("Login successful:", response);

            // Update authentication state
            // by navigating to the dashboard.
            window.location.href = "/dashboard";

        } catch (error) {

            console.error("Login error:", error);

            setMessage(
                error.response?.data?.message || "Login failed"
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">

            <div className="bg-white p-8 rounded-xl shadow-lg w-80">

                <h2 className="text-2xl font-bold mb-5 text-center">
                    Student Login
                </h2>


                <form
                    onSubmit={handleLogin}
                    className="flex flex-col gap-3"
                >

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="border p-3 rounded"
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className="border p-3 rounded"
                    />


                    <Button type="submit" disabled={loading}>

                        {loading ? "Logging in..." : "Login"}

                    </Button>

                </form>


                {message && (

                    <p className="mt-4 text-center text-red-500">
                        {message}
                    </p>

                )}


                <p className="mt-5 text-center text-sm">

                    Don't have an account?

                    {" "}

                    <Link
                        to="/register"
                        className="text-blue-600 font-semibold"
                    >
                        Register
                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;