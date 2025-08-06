import React from 'react'
import "./Volunteer.css"

function Volunteer() {
    return (
        <>
            <section className='volunteer'>
                <div className="form-sec">
                    <h1>Volunteer Form</h1>
                    <form action="">
                        <label htmlFor="name">Name</label>
                        <input id='name' type="text" placeholder='Enter Your name' />

                        <label htmlFor="age">Age</label>
                        <input id='age' type="number" placeholder='Enter Your age' />

                        <label htmlFor="dob">Date of birth</label>
                        <input id='dob' type="date" placeholder='Enter Your DOB' />

                        <label htmlFor="parent">Parent name</label>
                        <input id='parent' type="text" placeholder='Enter Your parent' />

                        <label htmlFor="email">Email</label>
                        <input id='email' type="text" placeholder='Enter Your email' />

                        <label htmlFor="phone">Phone</label>
                        <input id='phone' type="number" placeholder='Enter Your phone' />


                        <div className="days">
                            <label htmlFor="volunteer">How often can you volunteer:-</label><br />

                            <input id='volunteer' type="radio" name='volunteer' />
                            <label id='volunteer' htmlFor="volunteer">Daily</label><br />

                            <input id='volunteer' type="radio" name='volunteer' />
                            <label id='volunteer' htmlFor="volunteer">Weekly</label><br />

                            <input id='volunteer' type="radio" name='volunteer' />
                            <label id='volunteer' htmlFor="volunteer">Monthly</label><br />

                            <input id='volunteer' type="radio" name='volunteer' />
                            <label id='volunteer' htmlFor="volunteer">Occasionally</label>
                        </div>
                        <div className="skill">
                            <label htmlFor="skill">Skills and Interest:-</label><br />
                            <input type="checkbox" id="skill" />
                            <label id="skill" htmlFor="skill">Administration</label><br />
                            <input type="checkbox" id="skill" />
                            <label id="skill" htmlFor="skill">Teaching</label><br />
                            <input type="checkbox" id="skill" />
                            <label id="skill" htmlFor="skill">Event Planning</label><br />
                            <input type="checkbox" id="skill" />
                            <label id="skill" htmlFor="skill">Fundraising</label>
                        </div>
                        <button>Submit</button>
                    </form>
                </div>
            </section>
        </>
    )
}

export default Volunteer
