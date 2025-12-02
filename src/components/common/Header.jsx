import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 91) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="header_content d-flex flex-row align-items-center justify-content-start">
                <div className="logo"><Link to="/">The River</Link></div>
                <div className="ml-auto d-flex flex-row align-items-center justify-content-start">
                    <nav className="main_nav">
                        <ul className="d-flex flex-row align-items-start justify-content-start">
                            <li className={isActive('/')}><Link to="/">Home</Link></li>
                            <li className={isActive('/about')}><Link to="/about">About us</Link></li>
                            <li className={isActive('/booking')}><Link to="/booking">Rooms</Link></li>
                            <li className={isActive('/blog')}><Link to="/blog">Blog</Link></li>
                            <li className={isActive('/contact')}><Link to="/contact">Contact</Link></li>
                        </ul>
                    </nav>
                    <div className="book_button"><Link to="/booking">Book Online</Link></div>
                    <div className="header_phone d-flex flex-row align-items-center justify-content-center">
                        <img src="/images/phone.png" alt="" />
                        <span>0183-12345678</span>
                    </div>

                    {/* Hamburger Menu */}
                    <div className="hamburger"><i className="fa fa-bars" aria-hidden="true"></i></div>
                </div>
            </div>
        </header>
    );
};

export default Header;
