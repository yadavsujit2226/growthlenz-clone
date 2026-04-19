import React from 'react'

export const Aboutus = () => {
    const contents= [
        {
            img:"/p1.jpg",
            name:"Stephane Daniel Bezencon",
            post: "CEO",
        },
        {
            img:"/p2.jpg",
            name:"Anders Bech",
            post: "Strategic Advisor",
        },
        {
            img:"/p3.jpg",
            name:"Swaminathan Natarajan",
            post: "COO",
        },
        {
            img:"/p4.jpg",
            name:"Yan Kadoche Delgado",
            post: "Chief Financial Officer",
        },
        {
            img:"/p5.jpg",
            name:"Radha Venkatraman",
            post: "Director - Business Development",
        },
        {
            img:"/p6.jpg",
            name:"Ghazal Maboudi",
            post: "Strategic Marketing Partner",
        },
    ]
  return (
    <div className='about-us'>
        <div><b>ABOUT US</b></div>
        <div className='about-us-contents'>
            <div className='about-us-left'>
                <h1>Built by People Who Understand Industrial Operations</h1>
                <p>
                    GrowthLenz is more than a service provider; it’s an industrial-grade digital platform built to close the gaps traditional systems overlook. With 100+ years of combined leadership and engineering experience, we understand the realities of asset reliability, field operations, and decision workflows.
                </p>
                <p>
                    Our implementation model is built for speed, simplicity, and low cost, ensuring teams adopt the platform without friction. This foundation of deep industry knowledge makes GrowthLenz a practical, innovation-driven solution that delivers measurable operational impact.
                </p>
            </div>
            <ul className='about-us-right'>
                {
                    contents.map((item, ind)=>{
                       return <li>
                        <img src={`${item.img}`} alt="" />
                        <b><i>{item.name}</i></b>
                        <p><i>{item.post}</i></p>
                       </li>
                    })
                }
            </ul>
        </div>
        <button>Read full story</button>
    </div>
  )
}
