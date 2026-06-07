import { useEffect, useState } from "react";

import MainLayout
from "../layouts/MainLayout";

import { Html5QrcodeScanner }
from "html5-qrcode";

import { checkIn }
from "../api/securityApi";

function CheckIn() {

    const [message,
        setMessage] = useState("");

    useEffect(() => {

        const scanner =
            new Html5QrcodeScanner(
                "reader",
                {
                    qrbox: {
                        width: 250,
                        height: 250
                    },
                    fps: 5
                }
            );

        scanner.render(
            async (decodedText) => {

                try {

                    const response =
                        await checkIn(
                            decodedText
                        );

                    setMessage(
                        `✅ ${response.data.visitorName} checked in successfully`
                    );

                    scanner.clear();

                } catch (error) {

                    setMessage(
                        "❌ Invalid QR Code"
                    );
                }
            },
            () => {}
        );

        return () => {

            scanner.clear()
                .catch(() => {});
        };

    }, []);

    return (

        <MainLayout>

            <div className="card">

                <div className="card-header">

                    <h3>
                        Visitor Check-In
                    </h3>

                </div>

                <div className="card-body">

                    <div id="reader"></div>

                    {message && (

                        <div
                            className="alert alert-info mt-3"
                        >

                            {message}

                        </div>

                    )}

                </div>

            </div>

        </MainLayout>
    );
}

export default CheckIn;