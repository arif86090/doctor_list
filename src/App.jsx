
import './App.css'
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Navbar from './componnent/Navbar';
import Search from './componnent/Search';
import Services from './componnent/Services';
import SpecializedDoctors from './componnent/SpecializedDoctors';
import Doctors from './componnent/Doctors';
import DoctorDetails from './componnent/DoctorDetails';
import Blogs from './componnent/Blogs';
import Review from './componnent/Review';
import AllDoctorList from './componnent/AllDoctorList';
import Diagonistic from './componnent/Diagonistic';
import Footer from './componnent/Footer';


const PrevArrow = ({ className, style, onClick }) => (
  <button
    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full z-10 hover:bg-gray-700"
    onClick={onClick}
  >
    <FaChevronLeft size={20} />
  </button>
);

// Custom Next Arrow
const NextArrow = ({ className, style, onClick }) => (
  <button
    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full z-10 hover:bg-gray-700"
    onClick={onClick}
  >
    <FaChevronRight size={20} />
  </button>
);


function App() {



  return (


    <>
      <Navbar></Navbar>

      <Search></Search>

      <Services></Services>

      <SpecializedDoctors></SpecializedDoctors>

      <Doctors></Doctors>

      <DoctorDetails></DoctorDetails>

      <Blogs></Blogs>



      <AllDoctorList></AllDoctorList>


      <Diagonistic></Diagonistic>

      <Review></Review>

      <Footer></Footer>


    </>
  )
}

export default App
