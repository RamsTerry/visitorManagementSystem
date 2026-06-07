import { useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import { createUser }
from "../api/userApi";

function CreateUser() {

    const navigate =
        useNavigate();

    const [user, setUser] =
        useState({

            username: "",

            email: "",

            password: "",

            role: "HOST"
        });

    const handleChange =
        (e) => {

            setUser({

                ...user,

                [e.target.name]:
                    e.target.value
            });
        };

    const submit =
        async (e) => {

            e.preventDefault();

            await createUser(user);

            navigate("/users");
        };

    return (

        <MainLayout>

            <h3>
                Create User
            </h3>

            <form
                onSubmit={submit}
            >

                <input
                    name="username"
                    className="form-control mb-3"
                    placeholder="Username"
                    onChange={handleChange}
                />

                <input
                    name="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <select
                    name="role"
                    className="form-control mb-3"
                    onChange={handleChange}
                >

                    <option>
                        ADMIN
                    </option>

                    <option>
                        HOST
                    </option>

                    <option>
                        SECURITY
                    </option>

                    <option>
                        RECEPTIONIST
                    </option>

                </select>

                <button
                    className="btn btn-success"
                >

                    Save User

                </button>

            </form>

        </MainLayout>
    );
}

export default CreateUser;