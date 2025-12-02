import React, { useEffect } from 'react';

const Gallery = () => {
    useEffect(() => {
        if (window.$ && window.$('.gallery_slider').length) {
            const gallerySlider = window.$('.gallery_slider');
            gallerySlider.owlCarousel({
                items: 4,
                loop: false,
                autoplay: false,
                dots: false,
                nav: false,
                smartSpeed: 1200,
                responsive: {
                    0: { items: 1 },
                    576: { items: 2 },
                    768: { items: 3 },
                    992: { items: 4 }
                }
            });

            if (window.$('.colorbox').length) {
                window.$('.colorbox').colorbox({
                    rel: 'colorbox',
                    photo: true,
                    maxWidth: '95%',
                    maxHeight: '95%'
                });
            }
        }
    }, []);

    return (
        <div className="gallery">
            <div className="gallery_slider_container">
                <div className="owl-carousel owl-theme gallery_slider">

                    {/* Slide */}
                    <div className="gallery_item">
                        <div className="background_image" style={{ backgroundImage: "url(images/gallery_1.jpg)" }}></div>
                        <a className="colorbox" href="images/gallery_1.jpg"></a>
                    </div>

                    {/* Slide */}
                    <div className="gallery_item">
                        <div className="background_image" style={{ backgroundImage: "url(images/gallery_2.jpg)" }}></div>
                        <a className="colorbox" href="images/gallery_2.jpg"></a>
                    </div>

                    {/* Slide */}
                    <div className="gallery_item">
                        <div className="background_image" style={{ backgroundImage: "url(images/gallery_3.jpg)" }}></div>
                        <a className="colorbox" href="images/gallery_3.jpg"></a>
                    </div>

                    {/* Slide */}
                    <div className="gallery_item">
                        <div className="background_image" style={{ backgroundImage: "url(images/gallery_4.jpg)" }}></div>
                        <a className="colorbox" href="images/gallery_4.jpg"></a>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Gallery;
