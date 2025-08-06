import React from 'react'
import "./Main.css"
import AboutUs from './AboutUs'
import Volunteer from './Volunteer'
import Contact from './Contact'
function Main() {
    return (
        <>
            <main>
                <section className="main-section">
                    <h1>Empowering Children Through Education</h1>
                    <p>Patel Foundation helps children access quality education, Empowering thier future.</p>
                    <a href='#'>Get Involved</a>
                </section>
                <AboutUs />
                <Volunteer />
                <Contact />
            </main>
        </>
    )
}

export default Main
