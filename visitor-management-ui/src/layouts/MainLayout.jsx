import Sidebar from "../modules/Sidebar";
import Navbar from "../modules/Navbar";

function MainLayout({ children }) {

    return (

        <div className="d-flex">

            <Sidebar />

            <div
                className="flex-grow-1">

                <Navbar />

                <div className="p-4">

                    {children}

                </div>

            </div>

        </div>
    );
}

export default MainLayout;