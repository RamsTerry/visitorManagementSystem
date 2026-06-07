import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import {
    getUsers,
    deactivateUser
}
from "../api/userApi";

function Users() {

    const navigate = useNavigate();

    const [users, setUsers] =
        useState([]);

    useEffect(() => {

        loadUsers();

    }, []);

    const loadUsers =
        async () => {

            const response =
                await getUsers();

            setUsers(
                response.data
            );
        };

    const disableUser =
        async (id) => {

            await deactivateUser(id);

            loadUsers();
        };

    return (

        <MainLayout>

            <div className="d-flex justify-content-between mb-3">

                <h2>
                    Users
                </h2>

                <button
                    className="btn btn-primary"
                    onClick={() =>
                        navigate("/users/new")
                    }
                >

                    Add User

                </button>

            </div>

            <table
                className="table table-bordered"
            >

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>First Name</th>

                        <th>Last Name</th>

                        <th>Email</th>

                        <th>Roles</th>

                        <th>Status</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {users.map(
                        user => (

                            <tr
                                key={user.id}
                            >

                                <td>
                                    {user.id}
                                </td>

                                <td>
                                    {user.firstName}
                                </td>

                                <td>
                                    {user.lastName}
                                </td>

                                <td>
                                    {user.email}
                                </td>

                                <td>
                                    {user.roles?.join(", ")}
                                </td>

                                <td>

                                    <span
                                        className={
                                            user.enabled
                                                ? "badge bg-success"
                                                : "badge bg-danger"
                                        }
                                    >

                                        {
                                            user.enabled
                                                ? "Active"
                                                : "Disabled"
                                        }

                                    </span>

                                </td>

                                <td>

                                    <button
    className="btn btn-warning btn-sm me-2"
    onClick={() =>
        navigate(
            `/users/edit/${user.id}`
        )
    }
>
    Edit
</button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            disableUser(
                                                user.id
                                            )
                                        }
                                    >

                                        Disable

                                    </button>

                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </table>

        </MainLayout>
    );
}

export default Users;