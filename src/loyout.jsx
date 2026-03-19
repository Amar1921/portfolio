import React from "react";
import Navbar from "@/ui/navbar.jsx";
import { Outlet } from "react-router-dom";
import { Footer } from "@/ui/footer.jsx";

const Layout = () => {
    return (
        <>
            <Navbar />
            <main
                role="main"
                id="particles-container"
                style={{
                    display: "block",
                    width: "100%",
                    minHeight: "100vh",
                }}
            >
                <Outlet />
            </main>
            <Footer />
        </>
    );
};

export default Layout;