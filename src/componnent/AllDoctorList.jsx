import React from 'react';
import DoctorCard from './DoctorCard';

const AllDoctorList = () => {
    const doctors = [
        {
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
            name: "বিজয় কুমার",
            degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
            specialist: "অর্থোপেডিক সার্জন",
            hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
            reviwe: 5,
        },
        {
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
            name: "রুমানা রিয়াজ",
            degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
            specialist: "গাইনোকোলজিস্ট ",
            hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
            reviwe: 5,
        },
        {
            image:
                "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s",
            name: "হায়দার আলী",
            degree: "এমবিবিএস , এফসিপিএস  ,ডিএনবি",
            specialist: "কার্ডিওলজিস্ট ",
            hospital: "দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর",
            reviwe: 5,
        },
    ];
    return (
        <div className='py-20'>
            <div>

        {/* search */}

                <div className='bg-[#023154] p-10 md:w-8/12  m-auto mt-30 rounded-md'>
                    <div className='text-center text-white md:text-3xl mb-10 '><h2>ডাক্তারদের খুঁজুন এবং আপনার অ্যাপয়েন্টমেন্ট বুক করুন</h2></div>
                    <form action="">
                        <div className='grid md:grid-cols-2 lg:grid-cols-4 m-auto gap-5'>

                            <div className=''>
                                <select className="select select-info " >
                                    <option disabled selected>বিশেষত্ব</option>
                                    <option>  হৃদরোগ বিশেষজ্ঞ</option>
                                    <option>শিশু বিশেষজ্ঞ</option>
                                    <option>চক্ষু বিশেষজ্ঞ</option>
                                </select>
                            </div>
                            <div>
                                <input type="text" placeholder="ডাক্তার/হাসপাতালের/ডায়াগনস্টিক এর নাম  " class="input" />
                            </div>
                            <div className=''>
                                <select className="select select-info " >
                                    <option disabled selected>বিভাগ</option>
                                    <option>  দিনাজপুর</option>
                                    <option>রংপুর</option>
                                    <option>রাজশাহী</option>
                                </select>
                            </div>
                            <div className='search-btn py-2 rounded-md'>
                                <button className=''>ডাক্তার খুঁজুন</button>
                            </div>
                        </div>
                    </form>
                </div>


        {/* doctors card */}

                <div className='w-10/12 m-auto mt-30'>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {doctors.map((doc, index) => (

                            <DoctorCard key={index} doctor={doc} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AllDoctorList;