import { useEffect, useState } from "react";

import { useNavigate,
         useParams }
from "react-router-dom";

import MainLayout
from "../layouts/MainLayout";

import {
    getUserById,
    updateUser
}
from "../api/userApi";

function EditUser() {

    const { id } =
        useParams();

    const navigate =
        useNavigate();

    const [user,
        setUser] = useState({

            username: "",

            email: "",

            role: "",

            enabled: true
        });

    useEffect(() => {

        loadUser();

    }, []);

    const loadUser =
        async () => {

            try {

                const response =
                    await getUserById(id);

                const data =
                    response.data;

                setUser({

                    firstName:
                        data.firstName,

                    lastName:
                        data.lastName,

                    email:
                        data.email,

                    role:
                        data.roles[0],

                    enabled:
                        data.enabled
                });

            } catch (error) {

                console.error(error);
            }
        };

    const handleChange =
        (e) => {

            const value =
                e.target.type === "checkbox"
                    ? e.target.checked
                    : e.target.value;

            setUser({

                ...user,

                [e.target.name]:
                    value
            });
        };

    const submit =
        async (e) => {

            e.preventDefault();

            try {

                await updateUser(
                    id,
                    user
                );

                alert(
                    "User updated successfully"
                );

                navigate(
                    "/users"
                );

            } catch (error) {

                console.error(error);
            }
        };

    return (

        <MainLayout>

            <div className="card">

                <div className="card-header">

                    <h3>
                        Edit User
                    </h3>

                </div>

                <div className="card-body">

                    <form
                        onSubmit={submit}
                    >

                        <div className="mb-3">

                            <label>
                                First Name
                            </label>

                            <input
                                type="text"
                                name="firstName"
                                value={user.firstName}
                                onChange={handleChange}
                                className="form-control"
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Last Name
                            </label>

                            <input
                                type="text"
                                name="lastName"
                                value={user.lastName}
                                onChange={handleChange}
                                className="form-control"
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                className="form-control"
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Role
                            </label>

                            <select
                                name="role"
                                value={user.role}
                                onChange={handleChange}
                                className="form-control"
                            >

                                <option value="ADMIN">
                                    Admin
                                </option>

                                <option value="HOST">
                                    Host
                                </option>

                                <option value="SECURITY">
                                    Security
                                </option>

                                <option value="RECEPTIONIST">
                                    Receptionist
                                </option>

                            </select>

                        </div>

                        <div className="form-check mb-3">

                            <input
                                type="checkbox"
                                name="enabled"
                                checked={user.enabled}
                                onChange={handleChange}
                                className="form-check-input"
                            />

                            <label
                                className="form-check-label"
                            >

                                Active User

                            </label>

                        </div>

                        <button
                            className="btn btn-primary"
                        >

                            Update User

                        </button>

                    </form>

                </div>

            </div>

        </MainLayout>
    );
}

export default EditUser;