import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {
    const [active, setActive] = useState(false);

    useEffect(() => {
        const hamburger = document.querySelector('.hamburger');
        const menu = document.querySelector('.menu');
        const close = document.querySelector('.menu_close');

        const toggleMenu = () => {
            setActive(prev => !prev);
        };

        if (hamburger) hamburger.addEventListener('click', toggleMenu);
        if (close) close.addEventListener('click', toggleMenu);

        return () => {
            if (hamburger) hamburger.removeEventListener('click', toggleMenu);
            if (close) close.removeEventListener('click', toggleMenu);
        };
    }, []);

    return (
        <div className={`menu trans_400 d-flex flex-column align-items-end justify-content-start ${active ? 'active' : ''}`}>
            <div className="menu_close"><i className="fa fa-times" aria-hidden="true"></i></div>
            <div className="menu_content">
                <nav className="menu_nav text-right">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About us</Link></li>
                        <li><Link to="/booking">Rooms</Link></li>
                        <li><Link to="/blog">Blog</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>
            </div>
            <div className="menu_extra">
                <div className="menu_book text-right"><a href="#">Book online</a></div>
                <div className="menu_phone d-flex flex-row align-items-center justify-content-center">
                    <img src="/images/phone-2.png" alt="" />
                    <span>0183-12345678</span>
                </div>
            </div>
        </div>
    );
};

export default Menu;
