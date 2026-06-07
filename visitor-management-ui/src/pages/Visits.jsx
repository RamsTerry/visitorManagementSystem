import { useState, useEffect }
from "react";

import MainLayout
from "../layouts/MainLayout";

import { getVisits }
from "../api/visitApi";

function Visits() {

    const [visits,
        setVisits] = useState([]);

    useEffect(() => {

        loadVisits();

    }, []);

    const loadVisits =
        async () => {

            try {

                const response =
                    await getVisits();

                setVisits(
                    response.data
                );

            } catch (error) {

                console.error(error);
            }
        };

    return (

        <MainLayout>

            <h2>
                Visits
            </h2>

            <table
                className="table table-bordered"
            >

                <thead>

                    <tr>

                        <th>ID</th>

                        <th>Visitor</th>

                        <th>Host</th>

                        <th>Date</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {visits.map(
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

                                    <span
                                        className="badge bg-warning"
                                    >

                                        {visit.status}

                                    </span>

                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </table>

        </MainLayout>
    );
}

export default Visits;