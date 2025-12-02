import React, { useEffect } from 'react';
import Testimonials from '../components/home/Testimonials';

const About = () => {
    useEffect(() => {
        // Load Page Specific CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/styles/about.css';
        document.head.appendChild(link);

        const linkResp = document.createElement('link');
        linkResp.rel = 'stylesheet';
        linkResp.href = '/styles/about_responsive.css';
        document.head.appendChild(linkResp);

        // Init Logic
        if (window.$) {
            // Init Date Picker
            if (window.$('.datepicker').length) {
                var datePickers = window.$('.datepicker');
                datePickers.each(function () {
                    var dp = window.$(this);
                    var placeholder = dp.data('placeholder');
                    dp.val(placeholder);
                    dp.datepicker();
                });
            }

            // Init Milestones
            if (window.$('.milestone_counter').length) {
                var milestoneItems = window.$('.milestone_counter');
                var ctrl = new window.ScrollMagic.Controller();

                milestoneItems.each(function (i) {
                    var ele = window.$(this);
                    var endValue = ele.data('end-value');
                    var eleValue = ele.text();
                    var signBefore = ele.attr('data-sign-before') || "";
                    var signAfter = ele.attr('data-sign-after') || "";

                    var milestoneScene = new window.ScrollMagic.Scene({
                        triggerElement: this,
                        triggerHook: 'onEnter',
                        reverse: false
                    })
                        .on('start', function () {
                            var counter = { value: eleValue };
                            var counterTween = window.TweenMax.to(counter, 4, {
                                value: endValue,
                                roundProps: "value",
                                ease: window.Circ.easeOut,
                                onUpdate: function () {
                                    if (document.getElementsByClassName('milestone_counter')[i]) {
                                        document.getElementsByClassName('milestone_counter')[i].innerHTML = signBefore + counter.value + signAfter;
                                    }
                                }
                            });
                        })
                        .addTo(ctrl);
                });
            }

            // Init Loaders
            if (window.$('.loader').length) {
                var loaders = window.$('.loader');
                var ctrl = new window.ScrollMagic.Controller();

                loaders.each(function () {
                    var loader = this;
                    var endValue = window.$(loader).data('perc');

                    var loaderScene = new window.ScrollMagic.Scene({
                        triggerElement: this,
                        triggerHook: 'onEnter',
                        reverse: false
                    })
                        .on('start', function () {
                            var bar = new window.ProgressBar.Circle(loader, {
                                color: '#ffa37b',
                                strokeWidth: 2.5,
                                trailWidth: 0,
                                trailColor: 'transparent',
                                easing: 'easeInOut',
                                duration: 1400,
                                text: { autoStyleContainer: false },
                                from: { color: '#ffa37b', width: 2.5 },
                                to: { color: '#ffa37b', width: 2.5 },
                                step: function (state, circle) {
                                    circle.path.setAttribute('stroke', state.color);
                                    circle.path.setAttribute('stroke-width', state.width);
                                    var value = Math.round(circle.value() * 100);
                                    if (value === 0) {
                                        circle.setText('0%');
                                    } else {
                                        circle.setText(value + "%");
                                    }
                                }
                            });
                            bar.animate(endValue);
                        })
                        .addTo(ctrl);
                });
            }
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
                <div className="background_image" style={{ backgroundImage: "url(images/about.jpg)" }}></div>
                <div className="home_container">
                    <div className="container">
                        <div className="row">
                            <div className="col">
                                <div className="home_content text-center">
                                    <div className="home_title">About us</div>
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

            {/* About */}
            <div className="about">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="about_title"><h2>The River / 10 years of excellence</h2></div>
                        </div>
                    </div>
                    <div className="row about_row">

                        {/* About Content */}
                        <div className="col-lg-6">
                            <div className="about_content">
                                <div className="about_text">
                                    <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit.</p>
                                </div>
                                <div className="about_sig"><img src="images/sig.png" alt="" /></div>
                            </div>
                        </div>

                        {/* About Images */}
                        <div className="col-lg-6">
                            <div className="about_images d-flex flex-row align-items-start justify-content-between flex-wrap">
                                <img src="images/about_1.png" alt="" />
                                <img src="images/about_2.png" alt="" />
                                <img src="images/about_3.png" alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Split Section Right */}
            <div className="split_section_right container_custom">
                <div className="container">
                    <div className="row row-xl-eq-height">

                        <div className="col-xl-6 order-xl-1 order-2">
                            <div className="split_section_image">
                                <div className="background_image" style={{ backgroundImage: "url(images/milestones.jpg)" }}></div>
                            </div>
                        </div>

                        <div className="col-xl-6 order-xl-2 order-1">
                            <div className="split_section_right_content">
                                <div className="split_section_title"><h1>Luxury Resort</h1></div>
                                <div className="split_section_text">
                                    <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci.</p>
                                </div>

                                {/* Milestones */}
                                <div className="milestones_container d-flex flex-row align-items-start justify-content-start flex-wrap">

                                    {/* Milestone */}
                                    <div className="milestone d-flex flex-row align-items-start justify-content-start">
                                        <div className="milestone_content">
                                            <div className="milestone_counter" data-end-value="45">0</div>
                                            <div className="milestone_title">Rooms available</div>
                                        </div>
                                    </div>

                                    {/* Milestone */}
                                    <div className="milestone d-flex flex-row align-items-start justify-content-start">
                                        <div className="milestone_content">
                                            <div className="milestone_counter" data-end-value="21" data-sign-after="K">0</div>
                                            <div className="milestone_title">Tourists this year</div>
                                        </div>
                                    </div>

                                    {/* Milestone */}
                                    <div className="milestone d-flex flex-row align-items-start justify-content-start">
                                        <div className="milestone_content">
                                            <div className="milestone_counter" data-end-value="2">0</div>
                                            <div className="milestone_title">Swimming pools</div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Split Section Left */}
            <div className="split_section_left container_custom">
                <div className="container">
                    <div className="row">
                        <div className="col-xl-6">
                            <div className="split_section_left_content">
                                <div className="split_section_title"><h1>Wedding venue</h1></div>
                                <div className="split_section_text">
                                    <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum lacus suscipit sit. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci.</p>
                                </div>

                                {/* Loaders */}
                                <div className="loaders_container d-flex flex-row align-items-start justify-content-start flex-wrap">

                                    {/* Loader */}
                                    <div className="loader_container text-center">
                                        <div className="loader text-center" data-perc="0.9">
                                            <div className="loader_content">
                                                <div className="loader_title">Good Services</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Loader */}
                                    <div className="loader_container text-center">
                                        <div className="loader text-center" data-perc="0.8">
                                            <div className="loader_content">
                                                <div className="loader_title">Tourists</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Loader */}
                                    <div className="loader_container text-center">
                                        <div className="loader text-center" data-perc="1.0">
                                            <div className="loader_content">
                                                <div className="loader_title">Satisfaction</div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Loaders Image */}
                        <div className="col-xl-6">
                            <div className="split_section_image split_section_left_image">
                                <div className="background_image" style={{ backgroundImage: "url(images/loaders.jpg)" }}></div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <Testimonials />
        </>
    );
};

export default About;
