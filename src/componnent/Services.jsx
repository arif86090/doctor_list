import React from 'react';
import '../App.css'

const Services = () => {
    return (
        <div>
            <h2 className='text-center py-10 px-5 text-xl md:text-3xl text-[#023154] mt-20 font-bold'>আপনার জরুরি পরিস্থিতিতে সাহায্য করতে প্রস্তুত</h2>
            <div className='m-auto text-center px-5'><progress class="progress md:w-100"></progress></div>

            <div className='w-10/12 m-auto mt-20'>
                <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                    <div>
                        <div class="service-card card bg-base-100  shadow-md text-white">
                            <div className=' service-img py-5'>
                                <img
                                    className='object-cover'
                                    src="https://classroomclipart.com/image/static7/preview2/woman-medical-doctor-wearing-white-lab-coat-60156.jpg" />
                            </div>

                            <div class="card-body">
                                <h2 class="card-title font-semibold ">
                                    বিশেষজ্ঞ চিকিৎসকগণ  </h2>

                                <p className=''>আপনার সুস্থতার জন্য নিবেদিত অভিজ্ঞ চিকিৎসকদের সঙ্গে পরিচিত হোন</p>
                                <div class="card-actions justify-end">
                                    <button className='Service-btn mt-5 ]'>বিস্তারিত দেখুন</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="service-card card bg-base-100  shadow-md text-white">
                            <div className=' service-img py-5'>
                                <img
                                    className='object-cover'
                                    src="https://img.freepik.com/free-vector/flat-scientists-people-composition_1284-24406.jpg?semt=ais_hybrid&w=740" />
                            </div>

                            <div class="card-body">
                                <h2 class="card-title font-semibold ">
                                    ডায়াগনস্টিক সেবা</h2>

                                <p className=''>দিনাজপুর এর ডায়াগনস্টিক অনুযায়ী ডাক্তারদের রোগী দেখার সময় এবং ঠিকানা </p>
                                <div class="card-actions justify-end">
                                    <button className='Service-btn mt-5 ]'>বিস্তারিত দেখুন</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="service-card card bg-base-100 shadow-md text-white">
                            <div className=' service-img py-5'>
                                <img
                                    className='object-cover'
                                    src="https://static.vecteezy.com/system/resources/previews/005/317/549/non_2x/doctors-and-patients-cartoon-in-front-the-hospital-vector.jpg" />
                            </div>

                            <div class="card-body">
                                <h2 class="card-title font-semibold ">
                                    স্মার্ট হাসপাতাল সেবা</h2>

                                <p className=''>দিনাজপুর এর হাসপাতাল অনুযায়ী ডাক্তারদের রোগী দেখার সময় এবং ঠিকানা </p>
                                <div class="card-actions justify-end">
                                    <button className='Service-btn mt-5 ]'>বিস্তারিত দেখুন</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="service-card card bg-base-100  shadow-md  text-white">
                            <div className=' service-img py-5'>
                                <img
                                    className='object-cover'
                                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSysPFbtSh62nzkUbhVrFK5zP9N6dDOjTkXJQ&s" />
                            </div>

                            <div class="card-body">
                                <h2 class="card-title font-semibold ">
                                    অ্যাম্বুলেন্স সার্ভিস</h2>

                                <p className=''>দিন-রাত যেকোনো সময় জরুরি অ্যাম্বুলেন্স সেবা , তাদের মোবাইল নাম্বার দেওয়া হলো </p>
                                <div class="card-actions justify-end">
                                    <button className='Service-btn mt-5 ]'>বিস্তারিত দেখুন</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Services;