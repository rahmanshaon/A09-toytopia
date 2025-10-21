import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Banner = () => {
  const bgImage = "https://wallpapercave.com/wp/wp1883623.jpg";
  const bgImage2 = "https://wallpapercat.com/w/full/1/9/8/2136041-3840x2160-desktop-4k-hot-wheels-background.jpg";
  const bgImage3 = "https://images5.alphacoders.com/103/thumb-1920-1032170.jpg";

  return (
    <div className="my-8">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper rounded-2xl shadow-2xl"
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
                <h1 className="text-3xl font-semibold text-white lg:text-4xl">Build Your Imagination with <span className="text-blue-400">Lego</span></h1>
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
                <h1 className="text-3xl font-semibold text-white lg:text-4xl">Race to Victory with <span className="text-orange-400">Hot Wheels</span></h1>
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
                <h1 className="text-3xl font-semibold text-white lg:text-4xl">Dream Big with <span className="text-pink-400">Barbie</span></h1>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Banner;
