import React from "react";
interface Props {
  children?: React.ReactNode;
}
const Banner: React.FC<Props> = () => {
  return (
    <div className="py-3 px-4 mb-2 bg-light rounded-3 shadow-sm text-center">
      <h1 className="fw-bold mb-1">
        <span style={{ borderBottom: "5px solid #198754", paddingBottom: "6px", display: "inline-block", lineHeight: "0.8" }}>We</span>
        lcome to Your Mini Nursery
      </h1>
      <p className="text-muted mb-0">
        Manage your plant collection efficiently and effortlessly.
      </p>
    </div>
  );
};
export default Banner;