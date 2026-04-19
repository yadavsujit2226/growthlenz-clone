import { useState, useEffect } from "react";
import { BsBoxes } from "react-icons/bs";
import { TbDatabaseCog } from "react-icons/tb";
import { MdOutlineSettingsApplications } from "react-icons/md";
import { RiGroup3Line } from "react-icons/ri";
import { IoHardwareChipOutline } from "react-icons/io5";

import { MdOutlineTempleHindu } from "react-icons/md";
import { FaLongArrowAltRight } from "react-icons/fa";
import "../css/home.css";
import { ResultSection } from "./ResultSection";
import { Aboutus } from "./Aboutus";
import { WhyChoose } from "./WhyChoose";
import { Contact } from "./Contact";
import Industries from "./Industries";
import BlogSlider from "./BlogSlider";

const images = [
  "/bg1.webp",
  "/bg2.jpg",
  "/bg3.webp",
  "/bg4.jpg",
  "/bg5.webp",
  
];

export const Home = ()=> {
  const [index, setIndex] = useState(0);

  // Auto change every 3 sec
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
        <Content />
    <div
      className="slider"
      style={{ backgroundImage: `url(${images[index]})` }}
    >
      <div className="dots">
        {images.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          ></span>
        ))}
      </div>
    </div>

    <Section1/>
     <Section2/>
     <ResultSection/>
     <Aboutus/>
     <WhyChoose/>
     <Industries/>
     <BlogSlider/>
     <Contact/>
    </div>
  );

}

const Content = ()=>{
      const [index, setIndex] = useState(0);

       useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

   const constents = [
    {
        heading : "Identify Untapped Business Potential through Our Consulting Expertise",
        disc : "Our leadership expertise and process consulting and uncovers hidden opurtinuties in your operatinons and customer experience",
        link : "Book a Strategy Consultation"
    },
    {
        heading : "Turn Installed Base Data into Aftermarket Revenue",
        disc : "Optimize maintenance, reduce costs, ensures safety , and free up working capital with AI-driven insights tailored to you asset usage",
        link : "Explore Intelligent Industrial Operations"
    },
    {
        heading : "AI-Powered Maintenance for Smarter,Leaner Manufacturing",
        disc : " Optimize maintenance ,reduce costs, ensure safety ,and free up working capital with AI-driven insights tailored to your asset  usage",
        link : "Book a Strategy Consultation"
    },
    {
        heading : "Service That Deliver Measurable Business Impact",
        disc : "We create tailored application and deliver outsourced engineering expertise that elevates your customer experience and drives cost effciency",
        link : "View Biz Enablement"
    },
    {
        heading : "Identify Untapped Business Potential through Our Consulting Expertise",
        disc : "Our leadership expertise and process consulting and uncovers hidden opurtinuties in your operatinons and customer experience",
        link : "Book a Strategy Consultation"
    }
   ] 

   return <div className="hd-content">
 

                <h1>{constents[index].heading}</h1>
                <p>{constents[index].disc}</p>
                <button>{constents[index].link}</button>

   </div>
}


const Section1 = ()=>{
    const constents = [
        {
            icon: <BsBoxes />,
            heading: "Fragmented Data & lack of Visibility",
            desc : "Data in disconnected systems, limit insights and unified decision-making capabilities."
        },
        {
            icon: <TbDatabaseCog/>,
            heading: "Poor Data Quality & Underutilized Tools",
            desc : "Multiple tools are purchased but often underused, and poor data quality undermines outcomes."
        },
        {
            icon: <MdOutlineSettingsApplications/>,
            heading: "Misaligned Platforms & Processes",
            desc : "Systems built for record-keeping are often expected to drive execution, but this limits real-world operational results."
        }
    ]

    return <div className="home-section1">
             <div className="home-section1-lefthalf">
                <h2>
                  Digital transformation reimagines how your business works and serves customers,
                  <br/>
                   but success requires aligning technology, processes, and people.
                </h2>
                <big>
                    Why Most Transformation Efforts Fail?
                </big>
             </div>
             <div className="home-section1-righthalf">
                 {
                    constents.map((obj, ind)=>{
                        return <li>
                            <div className="section1-lefthalf-lefthalf">
                                {obj.icon}
                            </div>
                            <div className="section1-righthalf-righthalf">
                               <h3>{obj.heading}</h3>
                               <p>{obj.desc}</p>
                            </div>
                        </li>
                    })
                 }
             </div>
    </div>
}

// section2

const Section2 = ()=>{

    return <div className="section2">
        <h1 style={{textAlign:"center", marginTop:"5rem"}}>Our Transformation Approach</h1>
        <div className="section2-section1">
            <div className="img"> 
                <img src="/pic1.jpg" alt="" /></div>
            <div className="section2-subcontents">
                <div >
                    <div className="section2-subheading">
                       <div className="section2-subheading-icon"><MdOutlineTempleHindu/></div>
                       <div>
                        <h2>Intelligent Industrial Operations for OEMs & Manufacturers</h2>
                        <p>A unified system to manage Assets, People, and Procedures efficiently</p>
                       </div>
                    </div>
                    <ul>
                        <li>Asset Intelligence – Real-time tracking & optimization using ALC</li>
                        <li>Capabilities – workforce deployment & training made easy using SkillDPro</li>
                        <li>Execution – Standardize, digitize, execute using GembaFix</li>
                    </ul>
                    <button>Explore Industrial Transformation <FaLongArrowAltRight /></button>
                </div>
            </div>
        </div>

        <div className="section2-section2">
            <div className="img"><img src="/pic2.png" alt="" /></div>
            <div className="section2-subcontents">
                <div>
                    <div className="section2-subheading">   
                    <div className="section2-subheading-icon"><RiGroup3Line/></div>
                    <div>
                        <h2>Consulting</h2>
                        <p>Clarity before execution. Decisions before investment.</p>
                    </div>
                    </div>
                    <ul>
                        <li>Understand the customer journey map</li>
                        <li>Identify gaps</li>
                        <li>Focused digital interventions</li>
        
                    </ul>
                    <div className="section2-section2-experience">
                        <div className="section2-section2-experience1">Customer Experience</div>
                        <div className="section2-section2-experience2">Process Consulting</div>
                        <div className="section2-section2-experience3">Service Blueprinting</div>
                    </div>
                     <button>Explore Consulting Transformation <FaLongArrowAltRight /></button>  
                </div>
            </div>
        </div>
        <div className="section2-section3">
            <div className="img"><img src="/pic3.jpg" alt="" /></div>
            <div className="section2-subcontents">
                <div>
                    <div className="section2-subheading">
                    <div className="section2-subheading-icon"><IoHardwareChipOutline /></div>
                    <div>
                        <h2>Intelligent Industrial Operations for OEMs & Manufacturers</h2>
                        <p>A unified system to manage Assets, People, and Procedures efficiently</p>
                    </div>
                    </div>
                    <ul>
                        <li><b>Smart Application Development</b> – Design and deploy intelligent applications that automate workflows, integrate systems, and deliver real-time business visibility.</li>
                        <li><b>Engineering Services</b> – End-to-end engineering and back-office services that standardize execution, improve quality and compliance, and scale operations efficiently.</li>
                    </ul>
                    <button> Explore Biz Enablement <FaLongArrowAltRight /></button>
                </div>
            </div>
        </div>
    </div>
}
const Section3=()=>{
    return<>

    </>
}
