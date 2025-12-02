import React, { useEffect } from 'react';

const Features = () => {
    useEffect(() => {
        // Init SVG
        if (window.$ && window.$('img.svg').length) {
            window.jQuery('img.svg').each(function () {
                var $img = window.jQuery(this);
                var imgID = $img.attr('id');
                var imgClass = $img.attr('class');
                var imgURL = $img.attr('src');

                window.jQuery.get(imgURL, function (data) {
                    // Get the SVG tag, ignore the rest
                    var $svg = window.jQuery(data).find('svg');

                    // Add replaced image's ID to the new SVG
                    if (typeof imgID !== 'undefined') {
                        $svg = $svg.attr('id', imgID);
                    }
                    // Add replaced image's classes to the new SVG
                    if (typeof imgClass !== 'undefined') {
                        $svg = $svg.attr('class', imgClass + ' replaced-svg');
                    }

                    // Remove any invalid XML tags as per http://validator.w3.org
                    $svg = $svg.removeAttr('xmlns:a');

                    // Replace image with new SVG
                    $img.replaceWith($svg);
                }, 'xml');
            });
        }
    }, []);

    return (
        <div className="features">
            <div className="container">
                <div className="row">

                    {/* Icon Box */}
                    <div className="col-lg-4 icon_box_col">
                        <div className="icon_box d-flex flex-column align-items-center justify-content-start text-center">
                            <div className="icon_box_icon"><img src="images/icon_1.svg" className="svg" alt="https://www.flaticon.com/authors/monkik" /></div>
                            <div className="icon_box_title"><h2>Fabulous Resort</h2></div>
                            <div className="icon_box_text">
                                <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum.</p>
                            </div>
                        </div>
                    </div>

                    {/* Icon Box */}
                    <div className="col-lg-4 icon_box_col">
                        <div className="icon_box d-flex flex-column align-items-center justify-content-start text-center">
                            <div className="icon_box_icon"><img src="images/icon_2.svg" className="svg" alt="https://www.flaticon.com/authors/monkik" /></div>
                            <div className="icon_box_title"><h2>Infinity Pool</h2></div>
                            <div className="icon_box_text">
                                <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum.</p>
                            </div>
                        </div>
                    </div>

                    {/* Icon Box */}
                    <div className="col-lg-4 icon_box_col">
                        <div className="icon_box d-flex flex-column align-items-center justify-content-start text-center">
                            <div className="icon_box_icon"><img src="images/icon_3.svg" className="svg" alt="https://www.flaticon.com/authors/monkik" /></div>
                            <div className="icon_box_title"><h2>Luxury Rooms</h2></div>
                            <div className="icon_box_text">
                                <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia Curae; Suspendisse nec faucibus velit. Quisque eleifend orci ipsum, a bibendum.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Features;
