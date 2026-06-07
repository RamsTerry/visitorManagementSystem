import { Link, useNavigate } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    const logout = () => {

        if (
            window.confirm(
                "Are you sure you want to logout?"
            )
        ) {

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            navigate("/");
        }
    };

    return (

        <div
            className="bg-dark text-white"
            style={{
                width: "260px",
                minHeight: "100vh"
            }}
        >

            <div className="p-3 border-bottom">

                <h4>VMS</h4>

                <small>
                    Visitor Management System
                </small>

            </div>

            <ul className="nav flex-column p-2">

                <li className="nav-item">
                    <Link
                        className="nav-link text-white"
                        to="/dashboard"
                    >
                        Dashboard
                    </Link>
                </li>

                <li className="mt-3 text-secondary">
                    Visitor Management
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/visitors/new"
                    >
                        Register Visitor
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/visitors"
                    >
                        Visitor List
                    </Link>
                </li>

                <li className="mt-3 text-secondary">
                    Visit Management
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/schedule-visit"
                    >
                        Schedule Visit
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/visits"
                    >
                        Visit List
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/host-approvals"
                    >
                        Pending Approvals
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/approved-visits"
                    >
                        Approved Visits
                    </Link>
                </li>

                <li className="mt-3 text-secondary">
                    Security
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/check-in"
                    >
                        Check-In
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/check-out"
                    >
                        Check-Out
                    </Link>
                </li>

                <li className="mt-3 text-secondary">
                    Administration
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/users"
                    >
                        Users
                    </Link>
                </li>

                <li>
                    <Link
                        className="nav-link text-white"
                        to="/audit-logs"
                    >
                        Audit Logs
                    </Link>
                </li>

                <li className="mt-4">
                    <button
                        className="btn btn-danger w-100"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </li>

            </ul>

        </div>
    );
}

export default Sidebar;