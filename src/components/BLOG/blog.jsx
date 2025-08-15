
import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useState } from 'react';
import { Pagination, Autoplay } from 'swiper/modules'; 
import Buttonblog from "../buttons/button.jsx";
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import image from "../image/slider1.jpeg";
import "../Blog/blog.css";

export default function Blog() {
    const [swiperRef, setSwiperRef] = useState(null);

    return (
        <section id="blog" className="py-5">
        <div className="container blogCont">
            <div className="text-center">
                <p style={{ marginBottom: "-6px", color: "#9561fb" }}>News & Article</p>
                <h2 style={{ fontSize: "40px" }}>Read Our Latest Insights</h2>
            </div>

            <Swiper
                onSwiper={setSwiperRef}
                slidesPerView={3}
                spaceBetween={30}
                centeredSlides={true}
                pagination={{ clickable: true }}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    0: { slidesPerView: 1 },
                    640:{ slidesPerView:2},       
                    768: { slidesPerView: 3 },  
                    1024: { slidesPerView: 4 },     
                }}
                modules={[Pagination, Autoplay]}
                className="mySwiper"
            >
                {[...Array(6)].map((_, index) => (
                    <SwiperSlide key={index}>
                        <div className="card mt-5 w-75">
                            <img src={image} className="card-img-top mt-1 m-auto" style={{ width: "90%" }} />
                            <div className="card-body">
                                <h5 className="card-title">Card title </h5>
                                <p className="card-text">
                                    Some quick example text to build on the card title and make up the bulk of the card’s content.
                                </p>
                                <Buttonblog />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
        </section>
    );
}