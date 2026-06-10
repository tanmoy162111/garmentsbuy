"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CAPABILITY_CARDS } from "@/lib/content";

export function CapabilitiesCoverflow() {
  return (
    <section className="bg-navy py-24">
      <Container>
        <SectionHeading center light kicker="Our Capabilities" heading="Built for every product category"
          subtitle="Knit, woven, denim, sweater and workwear — full-package development from a single trusted partner." />
      </Container>
      <div className="mt-12">
        <Swiper
          modules={[EffectCoverflow, Autoplay, Pagination]}
          effect="coverflow" grabCursor centeredSlides loop
          slidesPerView="auto"
          autoplay={{ delay: 2600, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          coverflowEffect={{ rotate: 38, stretch: 0, depth: 140, modifier: 1, slideShadows: true }}
        >
          {CAPABILITY_CARDS.map((c) => (
            <SwiperSlide key={c.title} className="!w-72 md:!w-80">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-mid shadow-2xl">
                <img src={c.image} alt={c.title} className="h-72 w-full object-cover" />
                <div className="p-5">
                  <h3 className="text-xl font-bold text-white">{c.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{c.blurb}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
