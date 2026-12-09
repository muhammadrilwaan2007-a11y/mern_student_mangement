import { useNavigate } from "react-router-dom";
import { logoutStudent } from "../services/StudentApi";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = async () => {

        try {

            await logoutStudent();

            window.location.href = "/login";

        } catch (error) {

            console.error("Logout failed:", error);

        }

    };

    return (
        <nav className="flex justify-between items-center p-4 bg-slate-900 text-white">

            <h1 className="text-xl font-bold">
                Student Management
            </h1>

            <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded"
            >
                Logout
            </button>

        </nav>
    );
}

export default Navbar;