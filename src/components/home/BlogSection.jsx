import React, { useEffect } from 'react';

const BlogSection = () => {
    useEffect(() => {
        if (window.$ && window.$('.blog_slider').length) {
            const blogSlider = window.$('.blog_slider');
            blogSlider.owlCarousel({
                items: 3,
                autoplay: true,
                loop: true,
                smartSpeed: 1200,
                dots: false,
                nav: false,
                margin: 2,
                responsive: {
                    0: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });
        }
    }, []);

    return (
        <div className="blog">

            {/* Blog Slider */}
            <div className="blog_slider_container">
                <div className="owl-carousel owl-theme blog_slider">

                    {/* Slide */}
                    <div className="blog_slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_blog_1.jpg)" }}></div>
                        <div className="blog_content">
                            <div className="blog_date"><a href="#">Oct 20, 2018</a></div>
                            <div className="blog_title"><a href="#">How to book your stay</a></div>
                        </div>
                    </div>

                    {/* Slide */}
                    <div className="blog_slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_blog_2.jpg)" }}></div>
                        <div className="blog_content">
                            <div className="blog_date"><a href="#">Oct 20, 2018</a></div>
                            <div className="blog_title"><a href="#">10 restaurants in town</a></div>
                        </div>
                    </div>

                    {/* Slide */}
                    <div className="blog_slide">
                        <div className="background_image" style={{ backgroundImage: "url(images/index_blog_3.jpg)" }}></div>
                        <div className="blog_content">
                            <div className="blog_date"><a href="#">Oct 20, 2018</a></div>
                            <div className="blog_title"><a href="#">A perfect wedding</a></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BlogSection;
