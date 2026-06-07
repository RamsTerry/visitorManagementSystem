import { useState } from "react";
import { login } from "../api/authApi";
import { useNavigate } from "react-router-dom";

function Login() {

  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

 const submit = async (e) => {

    e.preventDefault();

    try {

        setLoading(true);
        setError("");

        const response = await login({
            email,
            password
        });

        localStorage.setItem(
            "token",
            response.data.token
        );

        navigate("/dashboard");

    } catch (error) {

        setError(
            "Invalid email or password"
        );

    } finally {

        setLoading(false);
    }
};

  return (

<div className="container-fluid vh-100 bg-light">

    <div className="row h-100">

        <div className="col-lg-6 d-none d-lg-flex align-items-center justify-content-center bg-primary text-white">

            <div className="text-center">

                <h1>
                    Visitor Management System
                </h1>

                <p>
                    Secure Visitor Registration,
                    Tracking and Approval
                </p>

            </div>

        </div>

        <div className="col-lg-6 d-flex align-items-center justify-content-center">

            <div
                className="card shadow-lg border-0"
                style={{ width: "450px" }}
            >

                <div className="card-body p-5">

                    <h3 className="text-center mb-4">
                        Sign In
                    </h3>

                    {
    error && (

        <div className="alert alert-danger">

            {error}

        </div>

    )
}

            <div className="card-body">

              <form onSubmit={submit}>

                <input
                  className="form-control mb-3"
                  placeholder="Email"
                  value={email}
                  onChange={(e)=>
                    setEmail(e.target.value)}
                />

                <div className="input-group mb-3">

    <input
        type={
            showPassword
                ? "text"
                : "password"
        }
        className="form-control"
        placeholder="Password"
        value={password}
        required
        onChange={(e) =>
            setPassword(e.target.value)
        }
    />

    <button
        type="button"
        className="btn btn-outline-primary"
        onClick={() =>
            setShowPassword(
                !showPassword
            )
        }
    >
        {showPassword
            ? "Hide"
            : "Show"}
    </button>
</div>
    <button
    className="btn btn-primary w-100"
    disabled={loading}
>

    {
        loading
            ? "Signing In..."
            : "Login"
    }

</button>
<div
    className="d-flex justify-content-between mb-3"
>

    <div>

        <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) =>
                setRememberMe(
                    e.target.checked
                )
            }
        />

        <span className="ms-2">
            Remember Me
        </span>

    </div>

    <a href="#">
        Forgot Password?
    </a>

</div>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div></div>
  );
}

export default Login;