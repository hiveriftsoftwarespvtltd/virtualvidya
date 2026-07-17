import Slider from "react-slick";
import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";
import { testimonials } from "../data/testimonials";

export function TestimonialSection() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    adaptiveHeight: true,

    slidesToShow: 3,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="text-[#FF7B35] font-semibold text-xs sm:text-sm uppercase tracking-wide">
            Success Stories
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-3">
            What Our Students Say
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-xl mx-auto">
            Real stories from students who found their perfect college with Virtual Vidya
          </p>
        </div>

        {/* Slider */}
        <div className="testimonial-carousel">
          <Slider {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-2">
                <Card className="h-full border hover:shadow-lg transition-all">
                  <CardContent className="p-4 sm:p-6 flex flex-col h-full">

                    {/* User */}
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#FF7B35]"
                      />
                      <div>
                        <div className="text-sm sm:text-base font-semibold text-gray-900">
                          {testimonial.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {testimonial.course}
                        </div>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-2">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3 w-3 sm:h-4 sm:w-4 fill-[#FF7B35] text-[#FF7B35]"
                        />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed flex-grow">
                      {testimonial.text}
                    </p>

                  </CardContent>
                </Card>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}