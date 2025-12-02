import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Booking = () => {
    useEffect(() => {
        // Load Page Specific CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/styles/booking.css';
        document.head.appendChild(link);

        const linkResp = document.createElement('link');
        linkResp.rel = 'stylesheet';
        linkResp.href = '/styles/booking_responsive.css';
        document.head.appendChild(linkResp);

        // Init Date Picker
        if (window.$ && window.$('.datepicker').length) {
            var datePickers = window.$('.datepicker');
            datePickers.each(function () {
                var dp = window.$(this);
                var placeholder = dp.data('placeholder');
                dp.val(placeholder);
                dp.datepicker();
            });
        }

        // Init Booking Slider
        if (window.$ && window.$('.booking_slider').length) {
            var bookingSlider = window.$('.booking_slider');
            bookingSlider.owlCarousel({
                items: 3,
                autoplay: true,
                autoplayHoverPause: true,
                loop: false,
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

        return () => {
            document.head.removeChild(link);
            document.head.removeChild(linkResp);
        };
    }, []);

    return (
        <>
            {/* Home */}
            <div className="home">
                <div className="background_image" style={{ backgroundImage: "url(images/booking.jpg)" }}></div>
                <div className="home_container">
                    <div className="container">
                        <div className="row">
                            <div className="col">
                                <div className="home_content text-center">
                                    <div className="home_title">Book a room</div>
                                    <div className="booking_form_container">
                                        <form action="#" className="booking_form" id="booking_form">
                                            <div className="d-flex flex-xl-row flex-column align-items-start justify-content-start">
                                                <div className="booking_input_container d-flex flex-row align-items-start justify-content-start flex-wrap">
                                                    <div><input type="text" className="datepicker booking_input booking_input_a booking_in" placeholder="Check in" required="required" /></div>
                                                    <div><input type="text" className="datepicker booking_input booking_input_a booking_out" placeholder="Check out" required="required" /></div>
                                                    <div><input type="number" className="booking_input booking_input_b" placeholder="Children" required="required" /></div>
                                                    <div><input type="number" className="booking_input booking_input_b" placeholder="Room" required="required" /></div>
                                                </div>
                                                <div><button className="booking_button trans_200">Book Now</button></div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking */}
            <div className="booking">
                <div className="container">
                    <div className="row">
                        <div className="col">

                            {/* Booking Slider */}
                            <div className="booking_slider_container">
                                <div className="owl-carousel owl-theme booking_slider">

                                    {/* Slide */}
                                    <div className="booking_item">
                                        <div className="background_image" style={{ backgroundImage: "url(images/booking_1.jpg)" }}></div>
                                        <div className="booking_overlay trans_200"></div>
                                        <div className="booking_item_content">
                                            <div className="booking_item_list">
                                                <ul>
                                                    <li>27 m² Patio</li>
                                                    <li>Balcony with view</li>
                                                    <li>Garden / Mountain view</li>
                                                    <li>Flat-screen TV</li>
                                                    <li>Air conditioning</li>
                                                    <li>Soundproofing</li>
                                                    <li>Private bathroom</li>
                                                    <li>Free WiFi</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="booking_price">$120/Night</div>
                                        <div className="booking_link"><Link to="/booking">Family Room</Link></div>
                                    </div>

                                    {/* Slide */}
                                    <div className="booking_item">
                                        <div className="background_image" style={{ backgroundImage: "url(images/booking_2.jpg)" }}></div>
                                        <div className="booking_overlay trans_200"></div>
                                        <div className="booking_item_content">
                                            <div className="booking_item_list">
                                                <ul>
                                                    <li>27 m² Patio</li>
                                                    <li>Balcony with view</li>
                                                    <li>Garden / Mountain view</li>
                                                    <li>Flat-screen TV</li>
                                                    <li>Air conditioning</li>
                                                    <li>Soundproofing</li>
                                                    <li>Private bathroom</li>
                                                    <li>Free WiFi</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="booking_price">$120/Night</div>
                                        <div className="booking_link"><Link to="/booking">Deluxe Room</Link></div>
                                    </div>

                                    {/* Slide */}
                                    <div className="booking_item">
                                        <div className="background_image" style={{ backgroundImage: "url(images/booking_3.jpg)" }}></div>
                                        <div className="booking_overlay trans_200"></div>
                                        <div className="booking_item_content">
                                            <div className="booking_item_list">
                                                <ul>
                                                    <li>27 m² Patio</li>
                                                    <li>Balcony with view</li>
                                                    <li>Garden / Mountain view</li>
                                                    <li>Flat-screen TV</li>
                                                    <li>Air conditioning</li>
                                                    <li>Soundproofing</li>
                                                    <li>Private bathroom</li>
                                                    <li>Free WiFi</li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="booking_price">$120/Night</div>
                                        <div className="booking_link"><Link to="/booking">Single Room</Link></div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Details Right */}
            <div className="details">
                <div className="container">
                    <div className="row">

                        {/* Details Image */}
                        <div className="col-xl-7 col-lg-6">
                            <div className="details_image">
                                <div className="background_image" style={{ backgroundImage: "url(images/details_1.jpg)" }}></div>
                            </div>
                        </div>

                        {/* Details Content */}
                        <div className="col-xl-5 col-lg-6">
                            <div className="details_content">
                                <div className="details_title">Family Room</div>
                                <div className="details_list">
                                    <ul>
                                        <li>27 m² Patio</li>
                                        <li>Balcony with view</li>
                                        <li>Garden / Mountain view</li>
                                        <li>Flat-screen TV</li>
                                        <li>Air conditioning</li>
                                        <li>Soundproofing</li>
                                        <li>Private bathroom</li>
                                        <li>Free WiFi</li>
                                    </ul>
                                </div>
                                <div className="details_long_list">
                                    <ul className="d-flex flex-row align-items-start justify-content-start flex-wrap">
                                        <li>Balcony</li>
                                        <li>Mountain view</li>
                                        <li>Terrace</li>
                                        <li>TV</li>
                                        <li>Satellite Channels</li>
                                        <li>Safety Deposit Box</li>
                                        <li>Heating</li>
                                        <li>Sofa</li>
                                        <li>Tile/Marble floor</li>
                                        <li>Mosquito net</li>
                                        <li>Wardrobe/Closet</li>
                                        <li>Sofa bed</li>
                                        <li>Shower</li>
                                        <li>Hairdryer</li>
                                        <li>Free toiletries</li>
                                        <li>Toilet</li>
                                        <li>Bath or Shower</li>
                                        <li>Toilet paper</li>
                                        <li>Tea/Coffee Maker</li>
                                        <li>Minibar</li>
                                        <li>Dining area</li>
                                        <li>Electric kettle</li>
                                        <li>Dining table</li>
                                        <li>Outdoor furniture</li>
                                        <li>Outdoor dining area</li>
                                        <li>Towels</li>
                                        <li>Linen</li>
                                        <li>Upper floors accessible by lift</li>
                                    </ul>
                                </div>
                                <div className="book_now_button"><a href="#">Book Now</a></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Details Left */}
            <div className="details">
                <div className="container">
                    <div className="row">

                        {/* Details Content */}
                        <div className="col-xl-5 col-lg-6 order-lg-1 order-2">
                            <div className="details_content">
                                <div className="details_title">Double Room</div>
                                <div className="details_list">
                                    <ul>
                                        <li>27 m² Patio</li>
                                        <li>Balcony with view</li>
                                        <li>Garden / Mountain view</li>
                                        <li>Flat-screen TV</li>
                                        <li>Air conditioning</li>
                                        <li>Soundproofing</li>
                                        <li>Private bathroom</li>
                                        <li>Free WiFi</li>
                                    </ul>
                                </div>
                                <div className="details_long_list">
                                    <ul className="d-flex flex-row align-items-start justify-content-start flex-wrap">
                                        <li>Balcony</li>
                                        <li>Mountain view</li>
                                        <li>Terrace</li>
                                        <li>TV</li>
                                        <li>Satellite Channels</li>
                                        <li>Safety Deposit Box</li>
                                        <li>Heating</li>
                                        <li>Sofa</li>
                                        <li>Tile/Marble floor</li>
                                        <li>Mosquito net</li>
                                        <li>Wardrobe/Closet</li>
                                        <li>Sofa bed</li>
                                        <li>Shower</li>
                                        <li>Hairdryer</li>
                                        <li>Free toiletries</li>
                                        <li>Toilet</li>
                                        <li>Bath or Shower</li>
                                        <li>Toilet paper</li>
                                        <li>Tea/Coffee Maker</li>
                                        <li>Minibar</li>
                                        <li>Dining area</li>
                                        <li>Electric kettle</li>
                                        <li>Dining table</li>
                                        <li>Outdoor furniture</li>
                                        <li>Outdoor dining area</li>
                                        <li>Towels</li>
                                        <li>Linen</li>
                                        <li>Upper floors accessible by lift</li>
                                    </ul>
                                </div>
                                <div className="book_now_button"><a href="#">Book Now</a></div>
                            </div>
                        </div>

                        {/* Details Image */}
                        <div className="col-xl-7 col-lg-6 order-lg-2 order-1">
                            <div className="details_image">
                                <div className="background_image" style={{ backgroundImage: "url(images/details_2.jpg)" }}></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Special */}
            <div className="special">
                <div className="parallax_background parallax-window" data-parallax="scroll" data-image-src="images/special.jpg" data-speed="0.8"></div>
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6 offset-xl-6 col-lg-8 offset-lg-2">
                            <div className="special_content">
                                <div className="details_title">Special Offer - Family Room</div>
                                <div className="details_list">
                                    <ul>
                                        <li>27 m² Patio</li>
                                        <li>Balcony with view</li>
                                        <li>Garden / Mountain view</li>
                                        <li>Flat-screen TV</li>
                                        <li>Air conditioning</li>
                                        <li>Soundproofing</li>
                                        <li>Private bathroom</li>
                                        <li>Free WiFi</li>
                                    </ul>
                                </div>
                                <div className="details_long_list">
                                    <ul className="d-flex flex-row align-items-start justify-content-start flex-wrap">
                                        <li>Balcony</li>
                                        <li>Mountain view</li>
                                        <li>Terrace</li>
                                        <li>TV</li>
                                        <li>Satellite Channels</li>
                                        <li>Safety Deposit Box</li>
                                        <li>Heating</li>
                                        <li>Sofa</li>
                                        <li>Tile/Marble floor</li>
                                        <li>Mosquito net</li>
                                        <li>Wardrobe/Closet</li>
                                        <li>Sofa bed</li>
                                        <li>Shower</li>
                                        <li>Hairdryer</li>
                                        <li>Free toiletries</li>
                                        <li>Toilet</li>
                                        <li>Bath or Shower</li>
                                        <li>Toilet paper</li>
                                        <li>Tea/Coffee Maker</li>
                                        <li>Minibar</li>
                                        <li>Dining area</li>
                                        <li>Electric kettle</li>
                                        <li>Dining table</li>
                                        <li>Outdoor furniture</li>
                                        <li>Outdoor dining area</li>
                                        <li>Towels</li>
                                        <li>Linen</li>
                                        <li>Upper floors accessible by lift</li>
                                    </ul>
                                </div>
                                <div className="book_now_button"><a href="#">Book Now</a></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Booking;
