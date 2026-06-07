import { useEffect, useState } from "react";

import MainLayout from "../layouts/MainLayout";

import {
    getApprovedVisits
}
from "../api/hostApi";

function ApprovedVisits() {

    const [visits,
        setVisits] = useState([]);

    useEffect(() => {

        loadVisits();

    }, []);

    const loadVisits =
        async () => {

            try {

                const response =
                    await getApprovedVisits();

                setVisits(
                    response.data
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
                        Approved Visits
                    </h3>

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
                                                    className="badge bg-success"
                                                >

                                                    {visit.status}

                                                </span>

                                            </td>

                                        </tr>

                                    )
                                )

                            ) : (

                                <tr>

                                    <td
                                        colSpan="6"
                                        className="text-center"
                                    >

                                        No approved visits found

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

export default ApprovedVisits;