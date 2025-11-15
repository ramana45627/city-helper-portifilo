import React from "react";
import { motion } from "framer-motion";
import { FaCar, FaBiking, FaPlane, FaHotel } from "react-icons/fa";
import "./Services.css";

const Services = () => {
  const services = [
    {
      icon: <FaCar className="text-blue-500 service-icon" />,
      title: "Car Rentals",
      desc: "Affordable car hire for your city travels — comfort and safety guaranteed.",
      price: "₹250 / hour",
    },
    {
      icon: <FaBiking className="text-green-500 service-icon" />,
      title: "Bike Rentals",
      desc: "Explore the streets freely with well-maintained bikes and quick booking support.",
      price: "₹100 / hour",
    },
    {
      icon: <FaPlane className="text-purple-500 service-icon" />,
      title: "Travel Planning",
      desc: "End-to-end trip assistance — destinations, bookings, and on-ground support.",
      price: "₹500 / hour",
    },
    {
      icon: <FaHotel className="text-orange-500 service-icon" />,
      title: "Hotel Booking",
      desc: "Best deals on hotels and homestays with verified reviews and 24×7 help.",
      price: "₹150 / hour",
    },
  ];

  return (
    <div className="services-page">
      {/* Header */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="services-title"
      >
        Our <span>Services</span>
      </motion.h2>

      {/* Services Grid */}
      <div className="services-grid">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="service-card"
          >
            {service.icon}
            <h3 className="service-title">{service.title}</h3>
            <p className="service-desc">{service.desc}</p>
            <p className="service-price">{service.price}</p>
            <button className="book-btn">Book Now</button>
          </motion.div>
        ))}
      </div>

      {/* Footer message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="services-footer"
      >
        🚗 Whether you’re traveling across cities or exploring your own — City
        Helper makes it easy to move, stay, and explore.
      </motion.p>
    </div>
  );
};

export default Services;
