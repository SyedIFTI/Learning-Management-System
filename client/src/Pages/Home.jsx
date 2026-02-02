import React from "react";
import Navbar from "../Components/Navbar";
import girlImage from "../assets/images/women.png";
import menImage from "../assets/images/men.png";
import Girlbook from "../assets/images/girlnotebook.jpg";
import trelologo from "../assets/images/trello.png";
import slacklogo from "../assets/images/slacklogo.png";
import micrologo from "../assets/images/micrologo.png";
import mondaylogo from "../assets/images/mondaylogo.png";
import notationlogo from "../assets/images/notationlogo.png";
import Footer from "../Components/Footer";
import StudentFeedback from "../Components/HomePageComp/StudentFeedback";
import Articel from "../Components/HomePageComp/Articel";
import Courses from "../Components/HomePageComp/Courses";
import {motion} from "motion/react"
import Curosr from "../Components/HomePageComp/Curosr";
import SplitText from '../Components/animations/SplitText'
import FadeContent from '../Components/animations/FadeContent'

const Home = () => {
  const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};
  return (
    <>
      <div>
       
        <div className="w-full  h-full">
            <Curosr/>
          <div className="w-full h-full   hero overflow-hidden ">
            <Navbar />
            <motion.div  className="md:flex bg-orange-400 ">
              <div className=" w-[200%] text-white py-2 md:p-10">
              <SplitText
  text="Leading educational platform available online"
  className="text-9xl font-semibold "
  delay={60}
  duration={0.6}
  ease="power3.out"
  splitType="chars"
  from={{ opacity: 0, y: 40 }}
  to={{ opacity: 1, y: 0 }}
  threshold={0.1}
  rootMargin="-100px"
  textAlign="left"
  onLetterAnimationComplete={handleAnimationComplete}
/>
                <h1 className="text-4xl font-semibold md:text-6xl tracking-wider">
                
                </h1>
                {/* <p className="text-lg text-gray-200 md:mt-2 md:w-80">
                  Online courses from the world's leading experts. Join 17
                  million learners today
                </p> */}
                <button className=" mt-2 px-2 py-1 w-34      md:px-2 md:py-2 text-emerald-950 bg-lime-400 md:w-44 md:rounded-lg md:mt-1">
                  Get Started
                </button>
                {/* <div className="flex items-center justify-between mt-4  md:w-[60%] ">
                  <h1 className="text-white font-bold tracking-wide md:text-4xl border-b-4 border-lime-400">
                    270+
                  </h1>
                  <h1 className="text-white font-bold tracking-wide md:text-4xl border-b-4 border-lime-400">
                    5550+
                  </h1>
                  <h1 className="text-white font-bold tracking-wide md:text-4xl border-b-4 border-lime-400">
                    330+
                  </h1>
                </div> */}
              </div>
         
            
            </motion.div>
          </div>
        </div>
        <div className="w-full h-full   flex justify-center items-center md:justify-between gap-4 md:gap-0 px-2 py-5 md:p-10">
          <img
            className="w-15 h-5 md:w-32 md:h-10"
            src="https://imgs.search.brave.com/x3kE3ExoWHTYI0XHHbzsLULN_FGcmwneWrfIaBaFMLo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hc3Nl/dHMuc3RpY2twbmcu/Y29tL2ltYWdlcy81/ODBiNTdmY2Q5OTk2/ZTI0YmM0M2M1MWYu/cG5n"
            alt=""
          />
          <img className="w-15 h-5 md:w-32 md:h-10" src={trelologo} alt="" />
          <img className="w-15 h-5 md:w-36 md:h-11" src={mondaylogo} alt="" />
          <img className="w-15 h-5 md:w-36 md:h-12" src={notationlogo} alt="" />
          <img className="w-15 h-5 md:w-32 md:h-14" src={slacklogo} alt="" />
        </div>
        <div className="w-full px-2 h-full py-5 md:p-10">
          <div className="w-84 md:w-1/2 p-2 ">
            <h1 className="text-3xl font-semibold md:text-5xl md:font-bold ">
              Your Online Learing Journey Made Easy
            </h1>
            <p className="text-base text-gray-500 md:mt-2 md:text-xl">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Suscipit
              aut asperiores nobis ab nostrum laborum eligendi tempore nihil
              eveniet soluta.
            </p>
          </div>
          <div className=" md:flex ">
            <div className="w-full py-5 px-2">
              <div  className="linediv border border-emerald-900 rounded-lg shadow-xl p-4">
                <div className="rounded-full  flex justify-center items-center bg-emerald-800 w-10 h-10">
                  <h1 className="text-lg font-semibold text-white">01</h1>
                </div>
                <h1 className="md:mt-3 text-base font-bold   md:text-2xl">
                  Choose your Course
                </h1>
                <p className="text-sm text-gray-400 md:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Aperiam, consequatur?
                </p>
              </div>
            </div>
            <div className="w-full py-5 px-2">
              <div className="linediv border border-emerald-900 rounded-lg shadow-xl p-4">
                <div className="rounded-full  flex justify-center items-center bg-emerald-800 w-10 h-10">
                  <h1 className="text-lg font-semibold text-white">02</h1>
                </div>
                <h1 className="md:mt-3 text-base font-bold  md:text-2xl">
                  Sign Up and Pay
                </h1>
                <p className="text-sm text-gray-400 md:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Aperiam, consequatur?
                </p>
              </div>
            </div>
            <div className="w-full py-5 px-2">
              <div className="linediv border border-emerald-900 rounded-lg shadow-xl p-4">
                <div className="rounded-full  flex justify-center items-center bg-emerald-800 w-10 h-10">
                  <h1 className="text-lg font-semibold text-white">03</h1>
                </div>
                <h1 className="md:mt-3 text-base font-bold  md:text-2xl">
                  Learn and Engage
                </h1>
                <p className="text-sm text-gray-400 md:text-base">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Aperiam, consequatur?
                </p>
              </div>
            </div>
          </div>
        </div>
        <Courses />

        {/* BANNER */}
        <div className="w-full md:flex md:justify-between md:h-92 bg-emerald-800  px-4 md:p-10 mt-5 py-2 ">

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
 
          <div className="text-white w-full">
            <h1 className="text-4xl font-bold md:text-6xl">
              Become an instructor
            </h1>
            <p className="text-base mt-2  md:text-xl">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Obcaecati quos quibusdam reprehenderit nemo magni voluptas.
            </p>
            <button className="mt-3 text-lg  px-2 py-1 bg-white text-emerald-800 font-semibold">
              Start teaching
            </button>
          </div>
</div>
          <div className="mt-5 md:mt-0 md:w-full md:h-full md:flex md:justify-center md:items-center ">
            <img className="object-cover h-92 " src={menImage} alt="" />
          </div>
        </div>
        {/* TRUSTED */}
        <StudentFeedback />
        {/* LATEST ARTICEL */}
        <Articel />

        <div className="p-10  my-20 px-2 md:flex md:justify-center md:items-center md:p-10 md:gap-10 ">
          <div className="textdiv text-center md:w-[40%] md:text-start">
            <h1 className="text-4xl font-bold md:text-5xl">
              Admission is open for the next year batch
            </h1>
            <p className="text-base md:text-lg md:mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa,
              voluptatem optio? Est dolorum dignissimos ab minus iure, provident
              aliquam sunt.
            </p>
          </div>
          <div className="flex justify-center items-center gap-3 mt-3 md:flex-col">
            <button className="px-2 py-2 bg-yellow-200 rounded-lg text-emerald-700 font-semibold md:p-3 md:w-40">
              Get Started Now
            </button>
            <button className="px-2 py-2 rounded-lg bg-emerald-800 text-white font-semibold md:p-3 md:w-40">
              +9200045918
            </button>
          </div>
          <div></div>
        </div>
        <div className="md:mt-4">
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Home;
