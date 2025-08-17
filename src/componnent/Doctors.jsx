import React from 'react';
import DoctorCard from './DoctorCard';

const Doctors = () => {
    const doctors = [
        {
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
            name: "বিজয় কুমার",
            degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
            specialist: "অর্থোপেডিক সার্জন",
            hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
            reviwe:5,
        },
        {
            image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
        name: "রুমানা রিয়াজ",
        degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
        specialist: "গাইনোকোলজিস্ট ",
        hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
        reviwe:5,
        },
        {
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
            name: "হায়দার আলী",
            degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
            specialist: "কার্ডিওলজিস্ট ",
            hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
            reviwe:5,
        },
    ];
    return (
        <div>
            <h2 className='text-center py-10 text-xl md:text-3xl text-[#023154] mt-20 font-bold'>৫০০ জন ডাক্তার, ১৫০ জন বিশেষজ্ঞ</h2>
            <div className='m-auto text-center px-5'><progress class="progress md:w-100"></progress></div>

            <div className='w-10/12 m-auto mt-20'>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctors.map((doc, index) => (

                        <DoctorCard key={index} doctor={doc} />
                    ))}
                </div>
            </div>




        </div>
    );
};

export default Doctors;