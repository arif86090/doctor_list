import React from 'react';
import { FaHospital } from "react-icons/fa";

const DoctorCard = ({ doctor }) => {
    return (
        <div>
            <div className="doctor-card flex flex-col xl:flex-row p-3 gap-3  rounded-2xl ">

                <div className=' doctor-img py-5'>
                    <img
                     className='object-cover'
                     src={doctor.image} alt="" />
                </div>

                <div className="py-5">
                    <h2 className="text-xl font-bold text-gray-800">{doctor.name}</h2>
                    <p className="text-sm font-bold  text-gray-600 mt-2">{doctor.degree}</p>
                    <p className="mt-1 text-gray-700 font-medium mt-3">
                        <span className="font-bold ">{doctor.specialist}</span>
                    </p>
                    <p className="text-gray-700 mt-3">
                        <span className="flex  justify-center"><span className='mr-2 font-bold '><FaHospital /></span> {doctor.hospital}</span>
                    </p>
                    <div className='flex items-center gap-2 py-2'>
                        <div className="rating rating-xs">
                            <div className="mask mask-star" aria-label="1 star"></div>
                            <div className="mask mask-star" aria-label="2 star"></div>
                            <div className="mask mask-star" aria-label="3 star" aria-current="true"></div>
                            <div className="mask mask-star" aria-label="4 star"></div>
                            <div className="mask mask-star" aria-label="5 star"></div>
                        </div>
                        <p>({ doctor.reviwe})</p>
                    </div>
                    <button className="w-full mt-4  bg-[#023154] text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition">

                        চেম্বার দেখুন
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DoctorCard;