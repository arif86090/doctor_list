import React from 'react';

const Diagonistic = () => {
    return (
        <div className='py-20 bg-gray-100'>


            <h2 className='p-5 text-center py-5 text-xl md:text-3xl text-[#023154] mt-20 font-bold'>আধুনিক ডায়াগনস্টিক সেবা</h2>
            <p className='p-5 text-center text-[#023154]'>দিনাজপুর এর ডায়াগনস্টিক অনুযায়ী ডাক্তারদের রোগী দেখার সময় এবং ঠিকানা</p>

            <div className='w-11/12 md:w-10/12 m-auto  mt-20'>
                <div>
                    <div className='grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5'>
                        <div className=" diagonistic-card card bg-base-100  rounded-xl shadow-xl">
                            <figure className="px-10 pt-10">
                                <img
                                    src="https://old.populardiagnostic.com/public/branch/9-20250702154049.webp"
                                    className="rounded-xl object-cover" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">পপুলার ডায়াগনস্টিক সেন্টার লিঃ</h2>

                                <div className='py-2'>
                                    <p>বাড়ী-৪৪,১নং উপশহর,ফুলবাড়ী বাসস্ট্যান্ড</p>
                                    <p className='mt-2'>সদর,দিনাজপুর</p>
                                </div>

                                <div className="card-actions mt-5 text-[#023154]">
                                    <button className="btn text-black w-full  btn-outline"> ২০ ডাক্তার এভেইলেবেল</button>
                                </div>
                            </div>
                        </div>
                        <div className="diagonistic-card card bg-base-100  shadow-xl">
                            <figure className="px-10 pt-10">
                                <img
                                    className='rounded-xl object-cover'
                                    src="https://scontent.fdac68-2.fna.fbcdn.net/v/t39.30808-6/470244208_560975653435592_4527307567610778362_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeFLvFD4ImYgBWzaVFAXzlsFHZP77D0lxa4dk_vsPSXFrk5-Ids0-3E1j9euxRm3s17LBa3vbtBTKuF60Xisdqp8&_nc_ohc=vCzZbo77zGcQ7kNvwHSIG2H&_nc_oc=AdmBekhNv0laSIotKOheGJ_Cmn5cBDclDEAnrHMlVXbKEVf2SI_OS82jkh3bTrmUP7E&_nc_zt=23&_nc_ht=scontent.fdac68-2.fna&_nc_gid=OwCPdKKUe2a-CNmJVvlhRA&oh=00_AfXE8RqCNklM084oKjys2aZAsR28Z1R1J17Xe5oE2oUQlw&oe=68A4E19C " />
                                    
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">ইসলামী ব্যাংক কমিউনিটি হাসপাতাল দিনাজপুর লিঃ</h2>

                                <div className='py-2'>
                                    <p>মেডিকেল কলেজ রোড, উপশহর</p>
                                    <p className='mt-2'>সদর,দিনাজপুর</p>
                                </div>

                                <div className="card-actions mt-5 text-[#023154]">
                                    <button className="btn text-black w-full  btn-outline"> ৪৫ ডাক্তার এভেইলেবেল</button>
                                </div>
                            </div>
                        </div>
                        <div className="diagonistic-card card bg-base-100  shadow-xl">
                            <figure className="px-10 pt-10">
                                <img
                                    className='rounded-xl object-cover'
                                    src="https://www.mawbiz.com.bd/application/views/module/product_image/zia-heart-foundation-hospital-amp-research-institute_1716206608_1.jpg" />
                                    
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title">জিয়া হার্ট ফাউন্ডেশন দিনাজপুর</h2>

                                <div className='py-2'>
                                    <p>মেডিকেল কলেজ রোড, উপশহর</p>
                                    <p className='mt-2'>সদর,দিনাজপুর</p>
                                </div>

                                <div className="card-actions mt-5 text-[#023154]">
                                    <button className="btn text-black w-full  btn-outline"> ৪৫ ডাক্তার এভেইলেবেল</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Diagonistic;