import React from 'react';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import Menu from '../components/common/Menu';

const MainLayout = ({ children }) => {
    return (
        <div className="super_container">
            <Header />
            <Menu />
            {children}
            <Footer />
        </div>
    );
};

export default MainLayout;
