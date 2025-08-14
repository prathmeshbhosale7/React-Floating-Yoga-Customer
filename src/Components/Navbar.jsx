import React from 'react'

function Navbar() {
    return (
        <div className='navbar'>
            <div className="logo">
                <div className="symbol">
                    s
                </div>
                <h3>
                    SERENITY YOGA
                </h3>
            </div>
            <div className="nav-list">
                <ul>
                    <li>About Us</li>
                    <li>Reviews</li>
                    <li>Trainers</li>
                    <li>Classes</li>
                </ul>
            </div>
        </div>
    );
}

export default Navbar