import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import sliderImgOne from "../../assets/sliderImgOne.jpeg"
import sliderImgTow from "../../assets/sliderImgTow.jpeg"
import sliderImgThree from "../../assets/sliderImgThree.jpeg"

const TrendingToys = () => {
  return (
    <div className="md:px-10">
      <h2 className="font-bold text-2xl md:text-3xl text-center  pt-5">
        Trending Toys
      </h2>
      <div className="border border-base-300 my-3"></div>
      <div>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 2000, disableOnInteraction: false }}
          loop={true}
          slidesPerView={1}
          className="md:h-full rounded-2xl"
        >
          <SwiperSlide>
            <div className="flex justify-around items-center my-4">
              <img className="w-fit" src={sliderImgOne} alt="Toy 1" />
              <h2 className="hidden md:block font-black text-4xl text-secondary">
                The bset Vintage Toys for modern Kids
              </h2>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex justify-around items-center my-4">
              <img className="w-fit" src={sliderImgTow} alt="Toy 2" />
              <h2 className="hidden md:block font-black text-4xl text-primary">
                The bset Vintage Toys for modern Kids
              </h2>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="flex justify-around items-center my-4">
              <img className="w-fit" src={sliderImgThree} alt="Toy 3" />
              <h2 className="hidden md:block font-black text-4xl">
                The bset Vintage Toys for modern Kids
              </h2>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default TrendingToys;
