import SectionTitle from "../components/section-title";
import { StarIcon } from "lucide-react";

export default function OurTestimonialSection() {
  const data = [
    {
      review:
        "I was confused about choosing the right country for MBBS. New Journey Educational Consultancy guided me clearly through every step. The process was smooth and transparent.",
      name: "Aarav Sharma",
      about: "MBBS Student – Kyrgyzstan",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200",
    },
    {
      review:
        "As parents, we were concerned about safety and recognition. The team explained everything clearly about NMC approval. We felt confident in our decision.",
      name: "Priya Mehta",
      about: "Parent of MBBS Student",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200",
    },
    {
      review:
        "From documentation to visa assistance, everything was handled professionally. I’m now studying in Kyrgyzstan and truly grateful for their support.",
      name: "Rohan Verma",
      about: "First-Year Medical Student",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60",
    },
    {
      review:
        "The counseling session helped me understand the full fee structure and licensing process. There were no hidden charges.",
      name: "Ananya Singh",
      about: "MBBS Aspirant",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60",
    },
  ];

  const TestimonialCard = ({ item }) => (
    <div className="w-80 shrink-0 bg-white border border-gray-200 rounded-lg p-6 mx-4 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex gap-1 mb-3">
        {[...Array(item.rating)].map((_, i) => (
          <StarIcon
            key={i}
            className="size-4 fill-indigo-600 text-indigo-600"
          />
        ))}
      </div>

      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
        “{item.review}”
      </p>

      <div className="flex items-center gap-3 mt-5">
        <img
          src={item.image}
          alt={item.name}
          className="size-11 rounded-full object-cover"
        />
        <div>
          <p className="text-gray-800 font-medium">{item.name}</p>
          <p className="text-xs text-gray-500">{item.about}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="mt-40 overflow-hidden">
      <SectionTitle
        title="Our Stories"
        subtitle="Hear from our students and parents about their journey."
      />

      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }

        .marquee-inner {
          animation: marqueeScroll 30s linear infinite;
        }

        .marquee-reverse {
          animation-direction: reverse;
        }
      `}</style>

      {/* Row 1 */}
      <div className="relative mt-12 max-w-6xl mx-auto overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>

        <div className="marquee-inner flex min-w-[200%] py-6">
          {[...data, ...data].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>

        <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
      </div>

      {/* Row 2 (Reverse) */}
      <div className="relative max-w-6xl mx-auto overflow-hidden">
        <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent"></div>

        <div className="marquee-inner marquee-reverse flex min-w-[200%] py-6">
          {[...data, ...data].map((item, index) => (
            <TestimonialCard key={index} item={item} />
          ))}
        </div>

        <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent"></div>
      </div>
    </section>
  );
}
