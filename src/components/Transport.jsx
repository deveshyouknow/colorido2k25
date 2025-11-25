import React from "react";
import { motion } from "framer-motion";
import "./Transport.css";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" }
  }),
};

const Transport = () => {
  return (
    <section className="transport-background">
      <motion.h4
        className="transport-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Transportation
      </motion.h4>

      <div className="transport-container">
        <motion.div
          className="transport-inner"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <motion.p
            className="transport-description"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
          >
            Convenient transport facilities to ensure smooth travel to and from the venue.
          </motion.p>

          <ul className="transport-list">
            {[
              "College Buses: Complimentary shuttle service from railway station and bus stand",
              "Pickup Points: Eluru Railway Station, Eluru Bus Stand",
              "Shuttle Timings: Every 2 hours from 8:00 AM to 8:00 PM",
              "Contact for Transport: +91 98765 43210 (Available 24/7)",
            ].map((item, index) => (
              <motion.li
                key={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index + 1}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Transport;
