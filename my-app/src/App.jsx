import { useEffect, useState } from "react";

import {
    Route,
    Routes,
    Navigate,
    useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import DashBoard from "./pages/DashBoard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import About from "./components/About";
import Student from "./components/Student";
import Setting from "./components/Setting";
import Crash from "./pages/Crash";

import { checkAuth } from "./services/StudentApi";

import "./App.css";


function App() {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    const location = useLocation();

    useEffect(() => {

        const verifyUser = async () => {

            try {

                await checkAuth();

                setIsAuthenticated(true);

            } catch (error) {

                setIsAuthenticated(false);

            } finally {

                setLoading(false);

            }

        };

        verifyUser();

    }, []);

    const isAuthPage =
        location.pathname === "/" ||
        location.pathname === "/login" ||
        location.pathname === "/register";


    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                Checking authentication...
            </div>
        );
    }


    return (

        <>

            {isAuthPage ? (

                <Routes>

                    <Route
                        path="/"
                        element={
                            isAuthenticated
                                ? <Navigate to="/dashboard" replace />
                                : <Login />
                        }
                    />

                    <Route
                        path="/login"
                        element={
                            isAuthenticated
                                ? <Navigate to="/dashboard" replace />
                                : <Login />
                        }
                    />

                    <Route
                        path="/register"
                        element={
                            isAuthenticated
                                ? <Navigate to="/dashboard" replace />
                                : <Register />
                        }
                    />

                </Routes>

            ) : (

                isAuthenticated ? (

                    <>

                        <Navbar />

                        <div className="flex min-h-screen bg-gray-100">

                            <Sidebar />

                            <main className="flex-1 p-5">

                                <Routes>

                                    <Route
                                        path="/dashboard"
                                        element={<DashBoard />}
                                    />

                                    <Route
                                        path="/about"
                                        element={<About />}
                                    />

                                    <Route
                                        path="/students"
                                        element={<Student />}
                                    />

                                    <Route
                                        path="/settings"
                                        element={<Setting />}
                                    />

                                    <Route
                                        path="/crash"
                                        element={<Crash />}
                                    />

                                    <Route
                                        path="*"
                                        element={<Navigate to="/dashboard" replace />}
                                    />

                                </Routes>

                            </main>

                        </div>

                        <Footer />

                    </>

                ) : (

                    <Navigate to="/login" replace />

                )

            )}

        </>

    );

}

export default App;