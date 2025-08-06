import React from "react";
import "./App.css"

import AboutUs from "./components/AboutUs.jsx";
import Footer from "./components/Footer.jsx";
import Main from "./components/Main.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Volunteer from "./components/Volunteer.jsx";
import Contact from "./components/Contact.jsx"; import { Link } from 'react-router-dom'
import Home from "./components/Home.jsx";

const App = () => {
    return (
        < >
            <Router>
                <header className="header">
                    <h1>Patel Foundation</h1>
                    <nav className="navigation">
                        <ul>
                            <li><Link to="/home">Home</Link></li>
                            <li><Link to="/aboutus ">About Us</Link></li>
                            <li><Link to="/volunteer">Volunteer</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </nav>
                </header>
                <Routes>
                    <Route path="/home" element={<Home />}></Route>
                    <Route path="/aboutus" element={<AboutUs />}></Route>
                    <Route path="/volunteer" element={<Volunteer />}></Route>
                    <Route path="/contact" element={<Contact />}></Route>
                </Routes>
            </Router>
        </>
    )
}
export default App;