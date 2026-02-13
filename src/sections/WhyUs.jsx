import { CheckCircle } from "lucide-react";
import SectionTitle from "../components/section-title";

export default function WhyUs() {
  const points = [
    "Transparent fee structure with no hidden charges",
    "Official partnerships with NMC-recognized universities",
    "Complete admission and visa assistance",
    "Personalized counseling for students and parents",
    "Post-arrival support in Kyrgyzstan",
    "Doctor-led guidance and experienced advisors",
  ];

  return (
    <section className="flex flex-col items-center justify-center mt-40 px-4">
      <SectionTitle
        title="Why Choose New Journey?"
        subtitle="We provide clarity, transparency, and complete support for your MBBS journey in Kyrgyzstan."
      />

      <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-4xl w-full">
        {points.map((point, index) => (
          <div
            key={index}
            className="flex items-start gap-4 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
          >
            <CheckCircle className="text-indigo-600 size-6 mt-1" />
            <p className="text-gray-700 text-sm md:text-base">{point}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


// import SectionTitle from "../components/section-title";
// import { CheckCircle } from "lucide-react";

// export default function WhyUs() {
//   const features = [
//     "24/7 Safety",
//     "Mess Facilities",
//     "Libraries",
//     "Laundry",
//     "Transportation",
//     "Medical Clinic",
//     "Best Accommodation",
//     "Visa & Travel Support",
//   ];

//   return (
//     <section className="mt-40 px-4">
//       <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">

//         {/* Left Side */}
//         <div>
//           <h2 className="text-3xl md:text-4xl font-semibold text-gray-800 mt-25">
//             Why Choose New Journey?
//           </h2>
//           <p className="mt-6 text-gray-600 leading-relaxed max-w-md text-center">
//             We don’t just process admissions — we provide complete support 
//             to ensure your MBBS journey in Kyrgyzstan is safe, structured, 
//             and stress-free from start to finish.
//           </p>
//         </div>

//         {/* Right Side */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//           {features.map((item, index) => (
//             <div
//               key={index}
//               className="flex items-center gap-4 bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
//             >
//               <CheckCircle className="text-indigo-600 size-5 shrink-0" />
//               <span className="text-gray-700 text-sm font-medium">
//                 {item}
//               </span>
//             </div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// }

