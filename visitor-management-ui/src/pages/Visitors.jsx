import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import {
    getVisitors,
    deactivateVisitor
} from "../api/visitorApi";

function Visitors() {

    const navigate = useNavigate();

    const [visitors, setVisitors] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadVisitors = async () => {

        try {

            const response =
                await getVisitors();

            setVisitors(response.data);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        loadVisitors();

    }, []);

    const handleDeactivate =
        async (id) => {

            const confirmDelete =
                window.confirm(
                    "Deactivate this visitor?"
                );

            if (!confirmDelete) return;

            try {

                await deactivateVisitor(id);

                loadVisitors();

            } catch (error) {

                console.error(error);
            }
        };

    return (

        <MainLayout>

            <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

        <h2>Visitors</h2>

        <span className="badge bg-primary">
            {visitors.length} Visitors
        </span>

    </div>

    <div>

        <button
            className="btn btn-outline-secondary me-2"
            onClick={loadVisitors}
        >
            Refresh
        </button>

        <button
            className="btn btn-primary"
            onClick={() =>
                navigate("/visitors/new")
            }
        >
            + Add Visitor
        </button>

    </div>

</div>

            <div className="card">

                <div className="card-body">

                    {loading ? (

                        <p>Loading visitors...</p>

                    ) : (

                       <div className="table-responsive">

    <table className="table table-hover align-middle">

                            <thead>

                                <tr>
                                    <th>ID</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Company</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>

                            </thead>

                            <tbody>

                                {visitors.length > 0 ? (

                                    visitors.map(visitor => (

                                        <tr key={visitor.id}>

                                            <td>{visitor.id}</td>

                                            <td>
                                                {visitor.fullName}
                                            </td>

                                            <td>
                                                {visitor.email}
                                            </td>

                                            <td>
                                                {visitor.phoneNumber}
                                            </td>

                                            <td>
                                                {visitor.company}
                                            </td>

                                            <td>

                                                <span
    className={`badge ${
        visitor.active
            ? "bg-success"
            : "bg-danger"
    }`}
>
    {visitor.active
        ? "Active"
        : "Inactive"}
</span>

                                            </td>

                                           <td>

    {/* <button
        className="btn btn-info btn-sm me-2"
        onClick={() =>
            navigate(`/visitors/details/${visitor.id}`)
        }
    >
        View
    </button> */}

    <button
        className="btn btn-warning btn-sm me-2"
        onClick={() =>
            navigate(
                `/visitors/edit/${visitor.id}`
            )
        }
    >
        Edit
    </button>

    {visitor.active && (

        <button
            className="btn btn-danger btn-sm"
            onClick={() =>
                handleDeactivate(
                    visitor.id
                )
            }
        >
            Deactivate
        </button>

    )}

</td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="7"
                                            className="text-center"
                                        >
                                            No visitors found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>
                        </div>

                    )}

                </div>

            </div>

        </MainLayout>
    );
}

export default Visitors;