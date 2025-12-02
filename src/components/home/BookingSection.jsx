import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const BookingSection = () => {
    useEffect(() => {
        if (window.$ && window.$('.booking_slider').length) {
            const bookingSlider = window.$('.booking_slider');
            bookingSlider.owlCarousel({
                items: 3,
                autoplay: true,
                autoplayHoverPause: true,
                loop: true,
                smartSpeed: 1200,
                dots: false,
                nav: false,
                margin: 30,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }
    }, []);

    return (
        <div className="booking">
            <div className="container">
                <div className="row">
                    <div className="col">
                        <div className="booking_title text-center"><h2>Book a room</h2></div>
                        <div className="booking_text text-center">
                            <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit.</p>
                        </div>

                        {/* Booking Slider */}
                        <div className="booking_slider_container">
                            <div className="owl-carousel owl-theme booking_slider">

                                {/* Slide */}
                                <div className="booking_item">
                                    <div className="background_image" style={{ backgroundImage: "url(images/booking_1.jpg)" }}></div>
                                    <div className="booking_overlay trans_200"></div>
                                    <div className="booking_price">$120/Night</div>
                                    <div className="booking_link"><Link to="/booking">Family Room</Link></div>
                                </div>

                                {/* Slide */}
                                <div className="booking_item">
                                    <div className="background_image" style={{ backgroundImage: "url(images/booking_2.jpg)" }}></div>
                                    <div className="booking_overlay trans_200"></div>
                                    <div className="booking_price">$120/Night</div>
                                    <div className="booking_link"><Link to="/booking">Deluxe Room</Link></div>
                                </div>

                                {/* Slide */}
                                <div className="booking_item">
                                    <div className="background_image" style={{ backgroundImage: "url(images/booking_3.jpg)" }}></div>
                                    <div className="booking_overlay trans_200"></div>
                                    <div className="booking_price">$120/Night</div>
                                    <div className="booking_link"><Link to="/booking">Single Room</Link></div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingSection;
