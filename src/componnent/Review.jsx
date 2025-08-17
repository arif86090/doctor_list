import React from 'react';
import Slider from 'react-slick';

const Review = () => {
  const reviews = [
    {
      id: 1,
      name: "ডাঃ রহিম",
      specialist: "কার্ডিওলজিস্ট",
      text: "খুবই ভালো ডাক্তার। রোগীর সাথে সুন্দরভাবে কথা বলেন এবং সবকিছু সহজভাবে বোঝান তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে।",
      img: "https://i.ibb.co/2n6g8wK/doctor1.jpg"
    },
    {
      id: 2,
      name: "ডাঃ করিম",
      specialist: "নিউরোলজিস্ট",
      text: "তিনি খুব যত্ন সহকারে আমার সমস্যা শুনেছেন। চিকিৎসা পদ্ধতিও অনেক আধুনিক। তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে",
      img: "https://i.ibb.co/vh6YZjC/doctor2.jpg"
    },
    {
      id: 3,
      name: "ডাঃ আয়েশা",
      specialist: "ডেন্টিস্ট",
      text: "খুবই পেশাদার এবং রোগীর প্রতি যত্নবান। চিকিৎসার সময় একদম আরামদায়ক লেগেছে তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে।",
      img: "https://i.ibb.co/8cWw6hN/doctor3.jpg"
    },
    {
      id: 4,
      name: "ডাঃ মাহমুদ",
      specialist: "মেডিসিন স্পেশালিস্ট",
      text: "অসাধারণ অভিজ্ঞতা! তিনি সবসময় ধৈর্যের সাথে রোগীর কথা শোনেন। তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে",
      img: "https://i.ibb.co/m8N9WgJ/doctor4.jpg"
    },
    {
      id: 5,
      name: "ডাঃ সারা",
      specialist: "গাইনোকোলজিস্ট",
      text: "তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে। তিনি আমাকে পরিবারের মতো দেখাশোনা করেছেন। খুবই নিরাপদ ও যত্নশীল মনে হয়েছে",
      img: "https://i.ibb.co/4PpN2zq/doctor5.jpg"
    }
  ];

  // Slick slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,       // mobile default = 1
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,   // প্রতি ৩ সেকেন্ডে auto slide
    arrows: true,
    responsive: [

      {
        breakpoint: 1024, // large screen (≥1024px)
        settings: {
          slidesToShow: 3
        }
      },
      {
        breakpoint: 768, // medium screen (≥768px)
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 576, // medium screen (≥768px)
        settings: {
          slidesToShow: 1
        }
      },
    ]
  };


  return (

    <div className=' py-20 mt-20'>


      <div className='text-center text-[#023154] font-bold text-xl md:text-3xl mb-4'><h2>আমাদের ব্যবহারকারীদের অভিজ্ঞতা</h2></div>
      <p className='text-center '>আমাদের ব্যবহারকারীদের মতামতের উপর ভিত্তি করে আমরা ক্রমাগত আমাদের পরিষেবা উন্নত করি</p>

      <div className="max-w-7xl mx-auto p-6  mt-20">
        <Slider {...settings}>
          {reviews.map((review) => (
            <div className=' p-4'>
              <div class=" review-card rounded-2xl shadow-md  p-5 "><blockquote class=" ">
                <svg class="w-8 h-8 text-gray-400 dark:text-gray-600 mb-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 18 14">
                  <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z"></path>
                </svg>
                <p className='italic'>"{review.text}"</p>

                <div className="rating rating-sm p-3">
                  <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <h2 className=' italic font-semibold text-gray-900 mt-5'>{review.name}</h2>
              </blockquote>

              </div>
            </div>
          ))}
        </Slider>
      </div>

      <div className='m-auto text-center mt-10'>
        <button className='btn review-btn '>আপনার অভিজ্ঞতা আমদের সাথে শেয়ার করুন</button>
      </div>
    </div>

  );
};

export default Review;