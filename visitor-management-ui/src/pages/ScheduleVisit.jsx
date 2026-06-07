import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import { getVisitors }
from "../api/visitorApi";

import { scheduleVisit }
from "../api/visitApi";

function ScheduleVisit() {

    const navigate = useNavigate();

    const [visitors,
        setVisitors] = useState([]);

    const [visit,
        setVisit] = useState({

            visitorId: "",

            hostName: "",

            hostEmail: "",

            purpose: "",

            visitDate: ""
        });

    useEffect(() => {

        loadVisitors();

    }, []);

    const loadVisitors =
        async () => {

            try {

                const response =
                    await getVisitors();

                setVisitors(
                    response.data
                );

            } catch (error) {

                console.error(error);
            }
        };

    const handleChange =
        (e) => {

            setVisit({

                ...visit,

                [e.target.name]:
                    e.target.value
            });
        };

    const submit =
        async (e) => {

            e.preventDefault();

            try {

                await scheduleVisit(
                    visit
                );

                alert(
                    "Visit scheduled successfully"
                );

                navigate(
                    "/visits"
                );

            } catch (error) {

                console.error(error);

                alert(
                    "Failed to schedule visit"
                );
            }
        };

    return (

        <MainLayout>

            <div className="card">

                <div className="card-header">

                    <h4>
                        Schedule Visit
                    </h4>

                </div>

                <div className="card-body">

                    <form
                        onSubmit={submit}
                    >

                        <div className="mb-3">

                            <label>
                                Visitor
                            </label>

                            <select
                                name="visitorId"
                                className="form-control"
                                onChange={handleChange}
                                required
                            >

                                <option value="">
                                    Select Visitor
                                </option>

                                {visitors.map(
                                    visitor => (

                                        <option
                                            key={visitor.id}
                                            value={visitor.id}
                                        >

                                            {visitor.fullName}

                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                        <div className="mb-3">

                            <label>
                                Host Name
                            </label>

                            <input
                                type="text"
                                name="hostName"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Host Email
                            </label>

                            <input
                                type="email"
                                name="hostEmail"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Purpose
                            </label>

                            <textarea
                                name="purpose"
                                className="form-control"
                                onChange={handleChange}
                            />

                        </div>

                        <div className="mb-3">

                            <label>
                                Visit Date
                            </label>

                            <input
                                type="date"
                                name="visitDate"
                                className="form-control"
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <button
                            className="btn btn-primary"
                        >

                            Schedule Visit

                        </button>

                    </form>

                </div>

            </div>

        </MainLayout>
    );
}

export default ScheduleVisit;