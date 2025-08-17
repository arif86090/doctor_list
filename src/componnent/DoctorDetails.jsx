import React from 'react';
import { FaHospital } from "react-icons/fa";
import { MdOutlineAccessTimeFilled } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";

const DoctorDetails = () => {

    return (
        <div>
            <h2 className='text-center px-5 py-10 text-xl md:text-3xl text-[#023154] mt-20 font-bold'><span className='text-[#078ff7]'>ডা. রুমানা রিয়াজ</span>  -এর রোগী দেখার সময় এবং স্থান </h2>
            <div className='md:w-10/12 lg:w-10/12 xl:w-8/12   m-auto mt-20'>

                <div className='flex flex-col md:flex-row   gap-10 p-5'>
                    <div className='doctorDetails-img' >
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs6BKcI7Ka6EvKIkE3Ce_1rBs_Nu1PcWs-3A&s" alt="" />
                    </div>
                    <div>
                        <div className="">
                            <h2 className="text-xl md:text-3xl font-bold text-gray-800">রুমানা রিয়াজ</h2>
                            <p className="text-sm font-bold  text-gray-600 mt-3">এমবিবিএস , এফসিপিএস  ,ডিএনবি</p>
                            <p className="mt-1 text-gray-700 font-medium mt-3">
                                <span className="font-bold py-2">গাইনোকোলজিস্ট</span>
                            </p>
                            <p className="text-gray-700 mt-3">
                                <span className="flex  "><span className='mr-2 font-bold '><FaHospital /></span> দিনাজপুর মেডিকেল কলেজ হাসপাতাল,দিনাজপুর</span>
                            </p>
                            <div className='flex items-center gap-2 py-2'>
                                <div className="rating rating-xs">
                                    <div className="mask mask-star" aria-label="1 star"></div>
                                    <div className="mask mask-star" aria-label="2 star"></div>
                                    <div className="mask mask-star" aria-label="3 star" aria-current="true"></div>
                                    <div className="mask mask-star" aria-label="4 star"></div>
                                    <div className="mask mask-star" aria-label="5 star"></div>
                                </div>
                                <p>(5)</p>
                            </div>

                        </div>
                    </div>
                </div>
                <div className='p-5'>
                    <div className='doctor-card mt-20  py-10  p-10'>
                        <h2 className='text-center text-bold text-3xl text-[#078ff7]'>চেম্বার নং-০১</h2>
                        <div className='mt-10 grid md:grid-cols-2 lg:grid-cols-3  gap-5'>
                            <div>
                                <h4 className='flex items-center  font-bold mt-5 '> <span className='mr-2 text-[#078ff7] text-2xl'><FaHospital /></span> রোগী দেখার স্থানঃ</h4>
                                <p className='mt-5'>পপুলার ডায়াগনস্টিক সেন্টার লিঃ</p>
                                <p className='py-2'>বাড়ী-৪৪,১নং উপশহর,ফুলবাড়ী বাসস্ট্যান্ড</p>
                                <p>সদর,দিনাজপুর</p>
                            </div>
                            <div>
                                <h4 className='flex items-center font-bold mt-5'> <span className='mr-2 text-[#078ff7] text-2xl'><MdOutlineAccessTimeFilled /></span> রোগী দেখার সময়ঃ </h4>
                                <p className='mt-5'>প্রতি শনি, রবি, সোম, মঙ্গল ,বুধ,বৃহস্পতিবার</p>
                                <p className='py-2 font-bold'>বিকাল ৪ টা - রাত ১০ টা</p>

                            </div>
                            <div>
                                <h4 className='flex items-center font-bold mt-5'> <span className='mr-1 text-[#078ff7] text-2xl'><IoCallSharp /></span> সিরিয়াল এর জন্যঃ </h4>
                                <p className='mt-5'>মোবাইলঃ</p>
                                <p className='mt-2 font-bold'> ০১৭৬২৯৩১৬০১</p>


                            </div>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default DoctorDetails;