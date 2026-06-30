import React from "react";
import {
  FaSmileBeam,
  FaShippingFast,
  FaAward,
  FaHeadset,
} from "react-icons/fa";
import ReasonCard from "./ReasonCard";

const WhyChoseUs = () => {
  const reasons = [
    {
      icon: <FaSmileBeam className="text-4xl text-secondary" />,
      title: "Kid-Friendly Experience",
      description:
        "Every toy we sell is safe, creative, and age-appropriate. We bring joy and imagination to your child’s playtime!",
    },
    {
      icon: <FaShippingFast className="text-4xl text-secondary" />,
      title: "Fast Local Delivery",
      description:
        "We work with trusted local couriers to ensure your orders reach you quickly and safely — right at your doorstep.",
    },
    {
      icon: <FaAward className="text-4xl text-secondary" />,
      title: "Quality & Trust",
      description:
        "All our toys are carefully curated from verified local sellers who prioritize quality and child safety.",
    },
    {
      icon: <FaHeadset className="text-4xl text-secondary" />,
      title: "24/7 Customer Support",
      description:
        "Our friendly support team is always here to help you with orders, returns, or any questions you might have.",
    },
  ];

  return (
    <section className="py-16 bg-base-300 mt-5 rounded-2xl">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-primary mb-4">
          Why Choose <span className="text-secondary">ToyTopia?</span>
        </h2>
        <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
          We’re more than just a toy store — we’re a community that celebrates
          creativity, learning, and local craftsmanship. Here’s why families
          love shopping with us:
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((item, index) => (
            <ReasonCard key={index} item={item}></ReasonCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoseUs;
