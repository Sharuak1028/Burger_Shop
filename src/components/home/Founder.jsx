import React from 'react';
import { motion } from 'framer-motion';

const Founder = () => {
  const options = {
    initial: {
      x: '-100%',
      opacity: 0,
    },
    whileInView: {
      x: 0,
      opacity: 1,
    },
  };

  return (
    <section className="founder-section">
      <motion.div {...options} className="founder-content">
        <img src="https://via.placeholder.com/200" alt="Founder" className="founder-image" />
        <h3 className="founder-name">Nelson</h3>
        <p className="founder-bio">
          Hey, everyone! I'm Nelson, the founder of Burger Bistro.
          <br />
          Our aim is to create the most delicious burgers on the planet.
        </p>
      </motion.div>
    </section>
  );
};

export default Founder;
