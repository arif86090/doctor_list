import React from 'react';

const SpecializedDoctors = () => {
    return (
        <div>
            <h2 className='text-center py-10 px-5 text-xl md:text-3xl text-[#023154] mt-20 font-bold'>দিনাজপুরের শীর্ষ বিশেষজ্ঞ ডাক্তারদের সাথে পরামর্শ করুন</h2>
            <div className='m-auto text-center px-5'><progress class="progress md:w-100"></progress></div>

            <div className='w-10/12 m-auto mt-10'>
                <div className='mt-40 grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10' >
                    <div class="S-Doctors-card card bg-base-100  ">
                        <div className='S-Doctors-img py-5'>
                            <img
                                className='object-cover'
                                src="https://c8.alamy.com/comp/2XTK4KE/dentist-doctor-cartoon-with-sad-rotten-tooth-prevention-diagnosis-and-treatment-of-tooth-and-gum-diseases-dental-hygiene-and-oral-care-prevention-2XTK4KE.jpg" />
                        </div>

                        <div class="card-body">
                            <h2 class="card-title font-semibold text-[#023154] ">
                                ডেন্টাল কেয়ার  </h2>
                            <p className='text-[#023154] py-3'>দাঁত ও মাড়ির সঠিক যত্নে অভিজ্ঞ দন্ত বিশেষজ্ঞরা</p>
                            <button className='Doctors-btn py-3 font-bold'>০৬ ডাক্তার এভেইলেবেল</button>

                        </div>
                    </div>
                    <div class="S-Doctors-card card bg-base-100  ">
                        <div className='S-Doctors-img py-5'>
                            <img
                                className='object-cover'
                                src="https://media.istockphoto.com/id/1269730868/vector/tiny-doctor-characters-at-huge-human-heart-measure-pulse-with-stethoscope-and-cholesterol.jpg?s=612x612&w=0&k=20&c=xPky1FYl-ju11p9MAblj1GJlU5GwaZ7i6wTEqStyMl0=" />
                        </div>

                        <div class="card-body">
                            <h2 class="card-title font-semibold text-[#023154] ">
                                বিশেষজ্ঞ কার্ডিওলজিস্ট  </h2>
                            <p className='text-[#023154] py-3'>হৃদযন্ত্রের রোগ নির্ণয় ও চিকিৎসায় অভিজ্ঞ বিশেষজ্ঞ</p>
                            <button className='Doctors-btn py-3 font-bold'>১০ ডাক্তার এভেইলেবেল</button>

                        </div>
                    </div>
                    <div class="S-Doctors-card card bg-base-100 ">
                        <div className='S-Doctors-img py-5'>
                            <img
                                className='object-cover'
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAzeqJXx8MH8fHcyOS2sXZXTOX1N06wjSKnw&s" />
                        </div>

                        <div class="card-body">
                            <h2 class="card-title font-semibold text-[#023154] ">
                                নিউরোলজি বিশেষজ্ঞগণ  </h2>
                            <p className='text-[#023154] py-3'>মস্তিষ্ক ও স্নায়ু রোগ নির্ণয়ে অভিজ্ঞ বিশেষজ্ঞ ডাক্তার</p>
                            <button className='Doctors-btn py-3 font-bold'>১৮ ডাক্তার এভেইলেবেল</button>

                        </div>
                    </div>
                    <div class="S-Doctors-card card bg-base-100  ">
                        <div className='S-Doctors-img py-5'>
                            <img
                                className='object-cover'
                                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrirm2UfRnOPt_X7Q9XBRN_DNowLumoxSnow&s" />
                        </div>

                        <div class="card-body">
                            <h2 class="card-title font-semibold text-[#023154] ">
                                মেডিসিন বিশেষজ্ঞগণ  </h2>
                            <p className='text-[#023154] py-3'>অভ্যন্তরীণ রোগ নির্ণয় ও চিকিৎসায় অভিজ্ঞ ডাক্তার</p>
                            <button className='Doctors-btn py-3 font-bold'>২০ ডাক্তার এভেইলেবেল</button>

                        </div>
                    </div>
                    <div class="S-Doctors-card card bg-base-100  ">
                        <div className='S-Doctors-img py-5'>
                            <img
                                className='object-cover'
                                src="https://img.freepik.com/free-vector/doctors-check-health-kidneys-urinary-system-clinic-medical-study-tiny-people-with-chronic-kidney-diseases-physiology-flat-vector-illustration-urology-nephrology-dialysis-concept_74855-21809.jpg?semt=ais_hybrid&w=740&q=80" />
                        </div>

                        <div class="card-body">
                            <h2 class="card-title font-semibold text-[#023154] ">
                                নেফ্রোলজি বিশেষজ্ঞগণ  </h2>
                            <p className='text-[#023154] py-3'>কিডনি ও মূত্রনালীর রোগ নির্ণয়ে অভিজ্ঞ ডাক্তার</p>
                            <button className='Doctors-btn py-3 font-bold'>৫ ডাক্তার এভেইলেবেল</button>

                        </div>
                    </div>

                </div>
            </div>


            <div className='mt-5 m-auto text-center see-more-btn'><button className='text-center'>বিস্তারিত দেখুন</button></div>

        </div>
    );
};

export default SpecializedDoctors;