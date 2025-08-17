import React from 'react';

const Blogs = () => {
    const blogs = [
        {
            id: 1,
            title: "প্রতিদিনের ছোট অভ্যাসে বড় পরিবর্তন",
            desc: "নিয়মিত হাঁটা, সঠিক খাবার আর পর্যাপ্ত ঘুমই হতে পারে চাবিকাঠি",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfPFdWLjemTudifDyIPJfS3L44kB86MWYmxA&s",
        },
        {
            id: 2,
            title: "সুস্থ থাকতে খাবারের নিয়ম মানুন",
            desc: "যত্ন নিন, কারণ একবার হারালে ফেরানো কঠিন",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgw57mQeBFM_IRoYZZkAMNwGArjEsQM2VvbQ&s",
        },
        {
            id: 3,
            title: "প্রতিদিন ব্যায়ামের ৫টি গুরুত্বপূর্ণ উপকারিতা ",
            desc: "পুষ্টিকর খাবারই আপনাকে রাখবে এনার্জেটিক",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtywLlLcUPUbAMh2vwy_lYeHc_xohif1JryQ&s",
        },
        {
            id: 4,
            title: "সুস্থ হৃদয়ের জন্য যা করবেন",
            desc: "জিম নয়, জীবনধারাই বদলে দেবে আপনাকে",
            img: "https://regencyhealthcare.in/wp-content/uploads/2019/09/03_09_Sept_blog.jpg",
        },
        {
            id: 4,
            title: "সুস্থ হৃদয়ের জন্য যা করবেন",
            desc: "জিম নয়, জীবনধারাই বদলে দেবে আপনাকে",
            img: "https://regencyhealthcare.in/wp-content/uploads/2019/09/03_09_Sept_blog.jpg",
        },
    ];
    return (
        <div>
            <h2 className=' text-center py-10 px-5 text-xl md:text-3xl text-[#023154] mt-20 font-bold'>আজ থেকেই শুরু করুন স্বাস্থ্যকর জীবনযাত্রা</h2>
            <div className='m-auto text-center px-5'><progress class="progress md:w-100"></progress></div>

            <div className='px-2 md:w-10/12 lg:w-9/12  m-auto mt-30'>
                <div className='grid lg:grid-cols-12 gap-10'>

                    {/* blogs heading */}

                    <div className='lg:col-span-6 p-3 lg:h-164 overflow-y-scroll'>
                        <h2 className='font-bold text-2xl mb-10'>নতুন স্বাস্থ্য পরামর্শ</h2>
                        <div className=''>
                            {
                                blogs.map(blog =>
                                    <div className=' flex mt-5 gap-3 bg-gray-100 p-3 rounded-xl '>
                                        <div className='blog-heading-img'>
                                            <img className='object-cover' src={blog.img} alt="" />
                                        </div>
                                        <div className='ml-2'>
                                            <h4 className='font-bold '>{blog.title}</h4>
                                            <p className='mt-2 text-sm'>{blog.desc}</p>
                                            <div className='mt-3 '>
                                                <p className='bg-[#023154] text-white px-4 py-1 rounded-xl text-sm inline-block '>1 hour ago</p>
                                            </div>
                                            
                                        </div>

                                    </div>
                                )
                            }
                        </div>

                    </div>

                    {/* blogs Details */}

                    <div className='lg:col-span-6 '>
                        <div>
                            <div className='heading-details-img rounded-xl'>
                                <img className='object-cover rounded-xl' src="https://i0.wp.com/images-prod.healthline.com/hlcmsresource/images/AN_images/healthy-eating-ingredients-1296x728-header.jpg?w=1155&h=1528" alt="" />
                            </div>
                            <h2 className='text-2xl py-5 mt-5 font-bold text-[#023154]'>সুস্থ হৃদয়ের জন্য যা করবেন</h2>
                            <p>সুস্থ জীবনধারার জন্য আজ থেকেই ছোট ছোট পদক্ষেপ নিন। সঠিক খাদ্যাভ্যাস, নিয়মিত ব্যায়াম এবং পর্যাপ্ত ঘুমই হতে পারে আপনার দীর্ঘমেয়াদী সুস্থতার চাবিকাঠি. তিদিনের সহজ অভ্যাস যেমন হাঁটা, পর্যাপ্ত পানি পান, এবং প্রাকৃতিক খাবার খাওয়া আপনার শরীর ও মনের জন্য বড় উপকার আনতে পারে। ছোট পরিবর্তনগুলিই সময়ের সাথে বড় ফল দেয় শরীরের যত্ন নিন, কারণ একবার হারালে তা সহজে ফিরে পাবেন না। নিয়মিত স্বাস্থ্য পরীক্ষা, পুষ্টিকর খাদ্য এবং মানসিক শান্তি রাখার অভ্যাস গড়ে তুলুন শরীরের যত্ন নিন, কারণ একবার হারালে তা সহজে ফিরে পাবেন না। নিয়মিত স্বাস্থ্য পরীক্ষা, পুষ্টিকর খাদ্য এবং মানসিক শান্তি রাখার অভ্যাস গড়ে তুলুন</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Blogs;