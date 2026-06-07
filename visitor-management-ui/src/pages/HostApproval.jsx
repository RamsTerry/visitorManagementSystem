import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import {
    getPendingVisits,
    approveVisit,
    rejectVisit
}
from "../api/hostApi";

function HostApproval() {

    const [visits,
        setVisits] = useState([]);

    useEffect(() => {

        loadPendingVisits();

    }, []);

    const loadPendingVisits =
        async () => {

            try {

                const response =
                    await getPendingVisits();

                setVisits(
                    response.data
                );

            } catch (error) {

                console.error(error);
            }
        };

    const approve =
        async (id) => {

            if (!window.confirm(
                "Approve this visit?"
            )) return;

            try {

                await approveVisit(id);

                alert(
                    "Visit approved successfully"
                );

                loadPendingVisits();

            } catch (error) {

                console.error(error);
            }
        };

    const reject =
        async (id) => {

            if (!window.confirm(
                "Reject this visit?"
            )) return;

            try {

                await rejectVisit(id);

                alert(
                    "Visit rejected"
                );

                loadPendingVisits();

            } catch (error) {

                console.error(error);
            }
        };

    return (

        <MainLayout>

            <div className="card">

                <div className="card-header">

                    <h4>
                        Pending Visit Approvals
                    </h4>

                </div>

                <div className="card-body">

                    <table
                        className="table table-bordered table-striped"
                    >

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Visitor</th>

                                <th>Host</th>

                                <th>Visit Date</th>

                                <th>Purpose</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {visits.length > 0 ? (

                                visits.map(
                                    visit => (

                                        <tr
                                            key={visit.id}
                                        >

                                            <td>
                                                {visit.id}
                                            </td>

                                            <td>
                                                {visit.visitorName}
                                            </td>

                                            <td>
                                                {visit.hostName}
                                            </td>

                                            <td>
                                                {visit.visitDate}
                                            </td>

                                            <td>
                                                {visit.purpose}
                                            </td>

                                            <td>

                                                <span
                                                    className={
                                                        visit.status === "PENDING"
                                                            ? "badge bg-warning"
                                                            : visit.status === "APPROVED"
                                                            ? "badge bg-success"
                                                            : "badge bg-danger"
                                                    }
                                                >
                                                    {visit.status}
                                                </span>

                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-success btn-sm me-2"
                                                    onClick={() =>
                                                        approve(
                                                            visit.id
                                                        )
                                                    }
                                                >

                                                    Approve

                                                </button>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        reject(
                                                            visit.id
                                                        )
                                                    }
                                                >

                                                    Reject

                                                </button>

                                            </td>

                                        </tr>

                                    )
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center"
                                    >

                                        No pending approvals

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>
    );
}

export default HostApproval;