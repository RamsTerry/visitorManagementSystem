import { useEffect, useState } from "react";

import MainLayout
from "../layouts/MainLayout";

import { getAuditLogs }
from "../api/auditApi";

function AuditLogs() {

    const [logs,
        setLogs] = useState([]);

    useEffect(() => {

        loadLogs();

    }, []);

    const loadLogs =
        async () => {

            const response =
                await getAuditLogs();

            setLogs(
                response.data
            );
        };

    return (

        <MainLayout>

            <div className="card">

                <div className="card-header">

                    <h3>
                        Audit Logs
                    </h3>

                </div>

                <div className="card-body">

                    <table
                        className="table table-bordered table-striped"
                    >

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>User</th>

                                <th>Action</th>

                                <th>Description</th>

                                <th>Date</th>

                            </tr>

                        </thead>

                        <tbody>

                            {logs.map(
                                log => (

                                    <tr
                                        key={log.id}
                                    >

                                        <td>
                                            {log.id}
                                        </td>

                                        <td>
                                            {log.username}
                                        </td>

                                        <td>
                                            {log.action}
                                        </td>

                                        <td>
                                            {log.description}
                                        </td>

                                        <td>
                                            {log.actionDate}
                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>
    );
}

export default AuditLogs;