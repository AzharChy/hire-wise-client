import React from 'react';
import Navbar from '../SharedLayouts/Navbar';
import { Outlet } from 'react-router';
import Footer from '../SharedLayouts/Footer';

const HomeLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default HomeLayout;