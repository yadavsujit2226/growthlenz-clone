import React from 'react';
import { PiChartLineUp } from "react-icons/pi";
import { TbClockUp } from "react-icons/tb";
import { FaRegChartBar } from "react-icons/fa";

export const ResultSection = () => {
    const contents = [
        {
            icon : <PiChartLineUp/>,
            title: "Increase Revenue & Wallet Share",
            decs: "OEMs can maximize aftermarket revenue and contribution margin by tapping into the existing installed base."
        },
        {
            icon:<TbClockUp/>,
            title: "Improved uptime & working capital",
            decs: "Enhanced reliability, safety and working capital optimization for manufacturers."
        },
        {
            icon:<FaRegChartBar />,
            title: "Better visibility across operations",
            decs: "See all operations in real time and make faster, data-driven decisions."
        }
    ]
  return (
    <div className='result-section'>
        <div className='result-section-top'>
            <div>Proven Results</div>
            <h1>Results clients achieve</h1>
            <p>Our hands-on process experience helps businesses gain exponential growth</p>
        </div>
        <ul className='result-section-container'>
            {
                contents.map((item, index)=>{
                    return <li className={`result-section-item${index+1}`}>
                        <div >{item.icon}</div>
                        <b>{item.title}</b>
                        <p>{item.decs}</p>
                    </li>
                })
            }
        </ul>
    </div>
  )
}
