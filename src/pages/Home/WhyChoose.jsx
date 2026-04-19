import React from "react";
import { FaCogs, FaDatabase, FaBrain, FaCloud, FaBolt, FaTag } from "react-icons/fa";

const dataLeft = [
  {
    icon: <FaCogs />,
    title: "Industrial Expertise",
    desc: "Benefit from practical, hands-on knowledge built over three decades across manufacturing and service industries.",
  },
  {
    icon: <FaDatabase />,
    title: "Master Data Management",
    desc: "Data quality and taxonomy form the backbone of reliable operations, and we understand this better than anyone.",
  },
  {
    icon: <FaBrain />,
    title: "AI-Enabled Insights",
    desc: "Make confident decisions with intelligent alerts, predictive guidance, and contextual recommendations.",
  },
];

const dataRight = [
  {
    icon: <FaCloud />,
    title: "Secure Deployments",
    desc: "Choose deployment models that match your compliance and governance needs.",
  },
  {
    icon: <FaBolt />,
    title: "Rapid Implementation",
    desc: "Achieve fast time to value with minimal disruption.",
  },
  {
    icon: <FaTag />,
    title: "Transparent pricing",
    desc: "No surprises, no hidden fees. We offer clear, straightforward commercial terms.",
  },
];

export function WhyChoose() {
  return (
    <div className="why-container">
      <h1>Why Choose GrowthLenz</h1>

      <div className="grid">
        {/* LEFT */}
        <div className="column">
          {dataLeft.map((item, i) => (
            <div className="row" key={i}>
              <div className="line"></div>
              <div className="icon-box">{item.icon}</div>
              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT */}
        <div className="column">
          {dataRight.map((item, i) => (
            <div className="row" key={i}>
              <div className="line"></div>
              <div className="icon-box">{item.icon}</div>
              <div className="content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}