import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <div className="w-48 bg-gray-200 p-5 flex flex-col h-screen">

            <h2 className="font-bold">Menu</h2>

            <Link to="/dashboard" className="mt-3">
                Dashboard
            </Link>

            <Link to="/about" className="mt-3">
                About
            </Link>

            <Link to="/students" className="mt-3">
                Students
            </Link>

            <Link to="/settings" className="mt-3">
                Settings
            </Link>

            <Link to="/register" className="mt-3">
                Register
            </Link>

            <Link to="/login" className="mt-3">
                Login
            </Link>

        </div>
    );
};

export default Sidebar;