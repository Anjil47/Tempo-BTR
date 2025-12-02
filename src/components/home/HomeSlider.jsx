import React, { useEffect } from 'react';

const HomeSlider = () => {
    useEffect(() => {
        if (window.$ && window.$('.home_slider').length) {
            const homeSlider = window.$('.home_slider');
            homeSlider.owlCarousel({
                items: 1,
                autoplay: true,
                loop: true,
                nav: false,
                smartSpeed: 1200
            });

            /* Custom dots events */
            if (window.$('.home_slider_custom_dot').length) {
                window.$('.home_slider_custom_dot').on('click', function () {
                    window.$('.home_slider_custom_dot').removeClass('active');
                    window.$(this).addClass('active');
                    homeSlider.trigger('to.owl.carousel', [window.$(this).index(), 1200]);
                });
            }

            /* Change active class for dots when slide changes by nav or touch */
            homeSlider.on('changed.owl.carousel', function (event) {
                window.$('.home_slider_custom_dot').removeClass('active');
                window.$('.home_slider_custom_dots li').eq(event.page.index).addClass('active');
            });
        }

        // Datepicker init
        if (window.$ && window.$('.datepicker').length) {
            var datePickers = window.$('.datepicker');
            datePickers.each(function () {
                var dp = window.$(this);
                var placeholder = dp.data('placeholder');
                dp.val(placeholder);
                dp.datepicker();
            });
        }
    }, []);

    return (
        <div className="home">
            <div className="home_slider_container">
                <div className="owl-carousel owl-theme home_slider">

                    {/* Slide */}
                    <div className="slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_1.jpg)" }}></div>
                        <div className="home_container">
                            <div className="container">
                                <div className="row">
                                    <div className="col">
                                        <div className="home_content text-center">
                                            <div className="home_title">A Luxury Stay</div>
                                            <div className="booking_form_container">
                                                <form action="#" className="booking_form">
                                                    <div className="d-flex flex-xl-row flex-column align-items-start justify-content-start">
                                                        <div className="booking_input_container d-flex flex-lg-row flex-column align-items-start justify-content-start">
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

                    {/* Slide */}
                    <div className="slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_1.jpg)" }}></div>
                        <div className="home_container">
                            <div className="container">
                                <div className="row">
                                    <div className="col">
                                        <div className="home_content text-center">
                                            <div className="home_title">A Luxury Stay</div>
                                            <div className="booking_form_container">
                                                <form action="#" className="booking_form">
                                                    <div className="d-flex flex-xl-row flex-column align-items-start justify-content-start">
                                                        <div className="booking_input_container d-flex flex-lg-row flex-column align-items-start justify-content-start">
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

                    {/* Slide */}
                    <div className="slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_1.jpg)" }}></div>
                        <div className="home_container">
                            <div className="container">
                                <div className="row">
                                    <div className="col">
                                        <div className="home_content text-center">
                                            <div className="home_title">A Luxury Stay</div>
                                            <div className="booking_form_container">
                                                <form action="#" className="booking_form">
                                                    <div className="d-flex flex-xl-row flex-column align-items-start justify-content-start">
                                                        <div className="booking_input_container d-flex flex-lg-row flex-column align-items-start justify-content-start">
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

                </div>

                {/* Home Slider Dots */}
                <div className="home_slider_dots_container">
                    <div className="home_slider_dots">
                        <ul id="home_slider_custom_dots" className="home_slider_custom_dots d-flex flex-row align-items-start justify-content-start">
                            <li className="home_slider_custom_dot active">01.</li>
                            <li className="home_slider_custom_dot">02.</li>
                            <li className="home_slider_custom_dot">03.</li>
                        </ul>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default HomeSlider;
