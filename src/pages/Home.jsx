import React from 'react';
import HomeSlider from '../components/home/HomeSlider';
import Features from '../components/home/Features';
import Gallery from '../components/home/Gallery';
import Testimonials from '../components/home/Testimonials';
import BookingSection from '../components/home/BookingSection';
import BlogSection from '../components/home/BlogSection';

const Home = () => {
    return (
        <>
            <HomeSlider />
            <Features />
            <Gallery />
            <Testimonials />
            <BookingSection />
            <BlogSection />
        </>
    );
};

export default Home;
