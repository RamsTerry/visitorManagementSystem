import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getDashboard } from "../api/dashboardApi";

function Dashboard() {

    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {

        try {

            setLoading(true);

            const response = await getDashboard();

            setStats(response.data);

        } catch (err) {

            setError(
                "Failed to load dashboard data"
            );

        } finally {

            setLoading(false);
        }
    };

    if (loading) {
        return (
            <MainLayout>
                <div className="text-center mt-5">
                    <div className="spinner-border"></div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2>
                        Visitor Management Dashboard
                    </h2>

                    <p className="text-muted">
                        Monitor visitors and visits in real time
                    </p>

                </div>

                <button
                    className="btn btn-primary"
                    onClick={loadDashboard}
                >
                    Refresh
                </button>

            </div>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="row">

                <DashboardCard
                    title="Visitors"
                    value={stats.totalVisitors}
                    icon="bi-people-fill"
                    bg="primary"
                />

                <DashboardCard
                    title="Visits"
                    value={stats.totalVisits}
                    icon="bi-journal-check"
                    bg="success"
                />

                <DashboardCard
                    title="Pending"
                    value={stats.pendingVisits}
                    icon="bi-clock-history"
                    bg="warning"
                />

                <DashboardCard
                    title="Approved"
                    value={stats.approvedVisits}
                    icon="bi-check-circle-fill"
                    bg="info"
                />

                <DashboardCard
                    title="Checked In"
                    value={stats.checkedInVisitors}
                    icon="bi-box-arrow-in-right"
                    bg="secondary"
                />

                <DashboardCard
                    title="Checked Out"
                    value={stats.checkedOutVisitors}
                    icon="bi-box-arrow-right"
                    bg="dark"
                />

                <DashboardCard
                    title="Rejected"
                    value={stats.rejectedVisits}
                    icon="bi-x-circle-fill"
                    bg="danger"
                />

                <DashboardCard
                    title="Users"
                    value={stats.totalUsers}
                    icon="bi-person-badge-fill"
                    bg="primary"
                />

            </div>

            <div className="row mt-4">

                <div className="col-md-6">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>
                                Quick Actions
                            </h5>

                            <button className="btn btn-success me-2">
                                New Visitor
                            </button>

                            <button className="btn btn-primary">
                                New Visit
                            </button>

                        </div>

                    </div>

                </div>

                <div className="col-md-6">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h5>
                                Today's Summary
                            </h5>

                            <p>
                                Visitors Checked In:
                                {" "}
                                {stats.checkedInVisitors || 0}
                            </p>

                            <p>
                                Pending Approvals:
                                {" "}
                                {stats.pendingVisits || 0}
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>
    );
}

function DashboardCard({
    title,
    value,
    icon,
    bg
}) {

    return (

        <div className="col-lg-3 col-md-4 col-sm-6 mb-4">

            <div
                className={`card bg-${bg} text-white shadow border-0`}
            >

                <div className="card-body">

                    <div className="d-flex justify-content-between">

                        <div>

                            <h6>
                                {title}
                            </h6>

                            <h2>
                                {value || 0}
                            </h2>

                        </div>

                        <i
                            className={`${icon} fs-1`}
                        ></i>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Dashboard;