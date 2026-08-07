import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginAdmin } from "../../services/authService";

import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {

        if (!email.trim() || !password.trim()) {

            alert("Please enter Email and Password.");

            return;

        }

        try {

            setLoading(true);

            const response = await loginAdmin(
                email,
                password
            );

            // Only Admins are allowed

            if (response.user.role !== "admin" && response.user.role !== "super_admin") {

                alert("Access Denied.\nOnly Administrators can login.");

                return;

            }

            // Check active status

            if (response.user.is_active === false) {

                alert("This administrator account is disabled.");

                return;

            }

            // Save Login

            localStorage.setItem(
                "token",
                response.access_token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(response.user)
            );

            navigate("/admin/courses");

        }

        catch (error) {

            console.log(error);

            alert(

                error?.response?.data?.detail ||

                "Invalid Email or Password"

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>AI University</h1>

                <p>Admin Panel</p>

                <input

                    type="email"

                    placeholder="Email"

                    value={email}

                    onChange={(e) =>
                        setEmail(e.target.value)
                    }

                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            handleLogin();

                        }

                    }}

                />

                <input

                    type="password"

                    placeholder="Password"

                    value={password}

                    onChange={(e) =>
                        setPassword(e.target.value)
                    }

                    onKeyDown={(e) => {

                        if (e.key === "Enter") {

                            handleLogin();

                        }

                    }}

                />

                <button

                    onClick={handleLogin}

                    disabled={loading}

                >

                    {

                        loading

                            ? "Logging in..."

                            : "Login"

                    }

                </button>

            </div>

        </div>

    );

}

export default Login;