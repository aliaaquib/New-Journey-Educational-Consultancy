import SectionTitle from "../components/section-title";

export default function OurLatestCreations() {

    const data = [
        {
            title: 'Jalal-Abad State University (JASU)',
            // description: 'Government university with global affiliations',
            image: '/assets/jasu.jpg',
        },
        {
            title: 'Jalal-Abad International University (JAIU)',
            // description: 'Fully English-medium MBBS program (5+1 years incl. internship)',
            image: '/assets/jaiu.jpeg',
        },
        {
            title: 'Osh International Medical University (OIMU)',
            // description: 'NMC & WHO recognized',
            image: '/assets/oimu.jpg',
        },
        {
            title: 'Osh State University – International Medical Faculty (OSU-IMF)',
            // description: 'NMC, WHO, FAIMER approved',
            image: '/assets/omu.jpeg',
        },
        {
            title: 'Central Asian International Medical University (CAIMU)',
            // description: 'Globally Recognized: Approved by WHO, NMC, FAIMER & ECFMG',
            image: '/assets/caimu.jpg',
        },
        {
            title: 'Central Asian International Medical University (CAIMU)',
            // description: 'Globally Recognized: Approved by WHO, NMC, FAIMER & ECFMG',
            image: '/assets/caimu.jpg',
        },
    ];
    return (
        <section className="flex flex-col items-center justify-center mt-40">
            <SectionTitle title="Universities We Work With" subtitle="We’re officially partnered with reputed medical universities in Kyrgyzstan." />
            <div className="flex flex-wrap items-center justify-center gap-10 mt-16">
                {data.map((item, index) => (
                    <div key={index} className="max-w-80 hover:-translate-y-0.5 transition duration-300">
                        <img className="rounded-xl" src={item.image} alt={item.title} />
                        <h3 className="text-base font-semibold text-slate-700 mt-4">{item.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}