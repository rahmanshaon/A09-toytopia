import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import "./Banner.css";

const Banner = () => {
  const bgImage = "https://i.ibb.co.com/27BdDb3s/slider1.jpg";
  const bgImage2 = "https://i.ibb.co.com/bjfDnMNm/slider2.jpg";
  const bgImage3 = "https://i.ibb.co.com/Kc2ny6Wn/slide3.jpg";

  return (
    <div className="mb-5">
      <Swiper
        effect={"fade"}
        fadeEffect={{
          crossFade: true,
        }}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        className="mySwiper shadow-2xl"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div
            className="hero min-h-[70vh] text-white"
            style={{
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="hero-overlay bg-black/80"></div>
            <div className="hero-content text-center">
              <div>
                <h1 className="text-3xl font-bold text-white lg:text-5xl">
                  Build Your Imagination with{" "}
                  <span className="text-blue-400">Lego</span>
                </h1>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div
            className="hero min-h-[70vh] text-white"
            style={{
              backgroundImage: `url(${bgImage2})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="hero-overlay bg-black/80"></div>
            <div className="hero-content text-center">
              <div>
                <h1 className="text-3xl font-bold text-white lg:text-5xl">
                  Race to Victory with{" "}
                  <span className="text-orange-400">Hot Wheels</span>
                </h1>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div
            className="hero min-h-[70vh] text-white"
            style={{
              backgroundImage: `url(${bgImage3})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="hero-overlay bg-black/80"></div>
            <div className="hero-content text-center">
              <div>
                <h1 className="text-3xl font-bold text-white lg:text-5xl">
                  Dream Big with <span className="text-pink-400">Barbie</span>
                </h1>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
