import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Header() {
    const [loginBtn, setLoginBtn] = useState("login")
    return (
        <div className='header'>
            <div className="logo-container">
                <img className='logo' src="https://static.vecteezy.com/system/resources/thumbnails/011/874/816/small_2x/chef-logo-design-illustration-restaurant-logo-vector.jpg" alt="Restaurant logo" />
            </div>
            <div className="navitems">
                <ul>
                    <li ><Link to="/" className='link' > Home</Link></li>
                    <li><Link to="/about" className='link'>About Us</Link> </li>
                    <li><Link to="/contact" className='link'>Contact Us</Link> </li>
                    <li>Cart</li>
                    <button onClick={() => {
                        loginBtn === "login" ? setLoginBtn("logout") : setLoginBtn("login")
                    }} className="button-34" role="button">{loginBtn}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header