import React, { useEffect } from 'react';

const Contact = () => {
    useEffect(() => {
        // Load Page Specific CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/styles/contact.css';
        document.head.appendChild(link);

        const linkResp = document.createElement('link');
        linkResp.rel = 'stylesheet';
        linkResp.href = '/styles/contact_responsive.css';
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

        // Load Google Maps Script
        const script = document.createElement('script');
        script.src = "https://maps.googleapis.com/maps/api/js?v=3.exp&key=AIzaSyCIwF204lFZg1y4kPSIhKaHEXMLYxxuMhA";
        script.async = true;
        script.defer = true;
        script.onload = () => {
            initGoogleMap();
        };
        document.body.appendChild(script);

        function initGoogleMap() {
            if (window.google && window.google.maps) {
                var myLatlng = new window.google.maps.LatLng(40.760836, -73.910357);
                var mapOptions = {
                    center: myLatlng,
                    zoom: 14,
                    mapTypeId: window.google.maps.MapTypeId.ROADMAP,
                    draggable: true,
                    scrollwheel: false,
                    zoomControl: true,
                    zoomControlOptions: {
                        position: window.google.maps.ControlPosition.RIGHT_CENTER
                    },
                    mapTypeControl: false,
                    scaleControl: false,
                    streetViewControl: false,
                    rotateControl: false,
                    fullscreenControl: true,
                    styles: [
                        {
                            "featureType": "road.highway",
                            "elementType": "geometry.fill",
                            "stylers": [
                                {
                                    "color": "#ffeba1"
                                }
                            ]
                        }
                    ]
                };

                // Initialize a map with options
                var map = new window.google.maps.Map(document.getElementById('map'), mapOptions);

                // Re-center map after window resize
                window.google.maps.event.addDomListener(window, 'resize', function () {
                    setTimeout(function () {
                        window.google.maps.event.trigger(map, "resize");
                        map.setCenter(myLatlng);
                    }, 1400);
                });
            }
        }

        return () => {
            document.head.removeChild(link);
            document.head.removeChild(linkResp);
            document.body.removeChild(script);
        };
    }, []);

    return (
        <>
            {/* Home */}
            <div className="home">
                <div className="background_image" style={{ backgroundImage: "url(images/contact.jpg)" }}></div>
                <div className="home_container">
                    <div className="container">
                        <div className="row">
                            <div className="col">
                                <div className="home_content text-center">
                                    <div className="home_title">Contact</div>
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

            {/* Contact */}
            <div className="contact">
                <div className="container">
                    <div className="row">

                        {/* Contact Content */}
                        <div className="col-lg-6">
                            <div className="contact_content">
                                <div className="contact_title"><h2>Get in touch</h2></div>
                                <div className="contact_list">
                                    <ul>
                                        <li>Main Str, no 253, New York, NY</li>
                                        <li>+546 990221 123</li>
                                        <li>music@contact.com</li>
                                    </ul>
                                </div>
                                <div className="contact_form_container">
                                    <form action="#" className="contact_form" id="contact_form">
                                        <div className="row">
                                            <div className="col-md-6 input_container">
                                                <input type="text" className="contact_input" placeholder="Your name" required="required" />
                                            </div>
                                            <div className="col-md-6 input_container">
                                                <input type="email" className="contact_input" placeholder="Your email address" required="required" />
                                            </div>
                                        </div>
                                        <div className="input_container"><input type="text" className="contact_input" placeholder="Subject" /></div>
                                        <div className="input_container"><textarea className="contact_input contact_textarea" placeholder="Message" required="required"></textarea></div>
                                        <button className="contact_button">Send</button>
                                    </form>
                                </div>
                            </div>
                        </div>

                        {/* Google Map */}
                        <div className="col-xl-5 col-lg-6 offset-xl-1">
                            <div className="contact_map">

                                {/* Google Map */}

                                <div className="map">
                                    <div id="google_map" className="google_map">
                                        <div className="map_container">
                                            <div id="map"></div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
};

export default Contact;
