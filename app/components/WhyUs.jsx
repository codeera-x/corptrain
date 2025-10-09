import React from "react";

const whyUs = ({ icon, heading, paragraph }) => {
  return (
    <div className="inner-container p-6 rounded-xl shadow-sm border bg-white">
      <div className="font mb-3">{icon}</div>
      <h3 className="text-lg font-semibold">{heading}</h3>
      {/* <span className="block text-sm text-slate-600 mb-2">{headingSpan}</span> */}
      <p className="text-slate-700 text-sm leading-relaxed">{paragraph}</p>
    </div>
  );
};

export default whyUs;