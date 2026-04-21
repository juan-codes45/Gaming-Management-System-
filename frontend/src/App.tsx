import React from 'react';
import './App.css';
import useAccess from "./hooks/useAccess";
import AuthPage from "./pages/AuthPage";
import LeftPanel from "./components/LeftPanel";
import {homePaths} from "./utils/paths";
import {Route, Routes} from "react-router-dom";
import HomePage from "./pages/HomePage";
import Notification from "./components/Notification";
import LogoutPage from "./pages/LogoutPage";
import CheckoutPage from "./pages/CheckoutPage";

function App() {
    const { loggedIn, removeToken } = useAccess();

    if(!loggedIn) return <AuthPage />
    return (
        <div className="App">
            <Notification />
            <LeftPanel paths={homePaths} />
            <section className={"w-full h-screen p-2 overflow-y-auto"}>
                <Routes>
                    <Route index={true} element={<HomePage />} />
                    <Route path={"/checkout"} element={<CheckoutPage />} />
                    <Route path={"/logout"} element={<LogoutPage />}  />
                </Routes>
            </section>
        </div>
    );
}

export default App;
