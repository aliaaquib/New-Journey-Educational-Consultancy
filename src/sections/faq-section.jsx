import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import SectionTitle from '../components/section-title';

export default function FaqSection() {
    const [isOpen, setIsOpen] = useState(false);
    const data = [
        {
            question: "Is MBBS in Kyrgyzstan recognized by NMC?",
            answer:
                "Yes. The universities we work with are NMC-recognized and follow international medical education standards. Students must qualify NEET as per NMC guidelines.",
        },
        {
            question: "Is NEET required for MBBS in Kyrgyzstan?",
            answer:
                "Yes, qualifying NEET is mandatory for Indian students who wish to study MBBS abroad and practice in India later.",
        },
        {
            question: "What is the total cost of MBBS in Kyrgyzstan?",
            answer:
                "Kyrgyzstan is one of the most affordable destinations for MBBS. The total cost includes tuition fees, hostel accommodation, and other basic expenses. We provide a clear, transparent fee breakdown with no hidden charges.",
        },
        {
            question: "Is Kyrgyzstan safe for international students?",
            answer:
                "Yes. Thousands of international students are currently studying in Kyrgyzstan. Universities provide secure hostel facilities and a supportive environment for students.",
        },
        {
            question: "Do you assist with visa and travel arrangements?",
            answer:
                "Yes. We provide complete visa guidance, documentation support, and pre-departure assistance to ensure a smooth transition to your university.",
        },
        {
            question: "Do you provide support after admission?",
            answer:
                "Absolutely. Our support continues even after you reach Kyrgyzstan. We stay connected to help students with settling in, documentation, and academic guidance.",
        },
    ];


    return (
        <section className='flex flex-col items-center justify-center mt-40'>
            <SectionTitle title="FAQ's" subtitle="Looking for answers to your frequently asked questions? Check out our FAQ's section below to find." />
            <div className='mx-auto mt-12 w-full max-w-xl'>
                {data.map((item, index) => (
                    <div key={index} className='flex flex-col border-b border-gray-200 bg-white'>
                        <h3 className='flex cursor-pointer items-start justify-between gap-4 py-4 font-medium' onClick={() => setIsOpen(isOpen === index ? null : index)}>
                            {item.question}
                            {isOpen === index ? <MinusIcon className='size-5 text-gray-500' /> : <PlusIcon className='size-5 text-gray-500' />}
                        </h3>
                        <p className={`pb-4 text-sm/6 text-gray-500 ${isOpen === index ? 'block' : 'hidden'}`}>{item.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}