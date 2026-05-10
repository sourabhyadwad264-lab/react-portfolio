import React from "react";

import { motion } from "framer-motion";

function Home() {
  return (
    <div className="home">
      <motion.h1 initial={{y:-50,opacity:0}} animate={{y:0,opacity:1}}>
        Hi, I'm Sourabh
      </motion.h1>

      <motion.h2 initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}>
        Frontend Developer 🚀
      </motion.h2>

      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1}}>
        I Build Modern, Interactive and High-Performance Web Apps.
      </motion.p>
    </div>
  );
}

export default Home;