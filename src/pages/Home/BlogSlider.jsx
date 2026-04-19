import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

// Swiper styles import karein
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const blogData = [
  {
    id: 1,
    title: "Pharma 4.0: Digital Asset Management for Smarter Inventories & Maintenance",
    desc: "Introduction In pharmaceutical manufacturing, every asset—from reactors and cleanroom utilities to packaging...",
    image: "pharma.jpg"
  },
  {
    id: 2,
    title: "Unplanned Downtime: A Multi-Million-Dollar Drain in Steel Manufacturing",
    desc: "Introduction In the steel industry, downtime is not just an operational inconvenience; it is a direct...",
    image: "steel.jpg",
    overlayText: "UNPLANNED DOWNTIME: A Multi-Million-Dollar Drain in Steel Manufacturing"
  },
  {
    id: 3,
    title: "Spares & Consumables: The Silent Drivers of Cement Plant Efficiency",
    desc: "In the cement industry, efficiency conversations often revolve around major assets like kilns, crushers,...",
    image: "cement.jpg",
    overlayText: "SPARES & CONSUMABLES: THE SILENT DRIVERS OF CEMENT PLANT EFFICIENCY"
  }
];

const BlogSlider = () => {
  return (
    <div className="slider-wrapper">
      <h1 className="main-title">DigitalSync360°</h1>
      
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={30}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mySwiper"
      >
        {blogData.map((blog) => (
          <SwiperSlide key={blog.id}>
            <div className="blog-card">
              <div className="card-image">
                <img src={blog.image} alt={blog.title} />
                {blog.overlayText && (
                  <div className="image-overlay">
                    <p>{blog.overlayText}</p>
                  </div>
                )}
              </div>
              <div className="card-body">
                <h3>{blog.title}</h3>
                <p>{blog.desc}</p>
                <a href="#" className="read-more">Read More</a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BlogSlider;