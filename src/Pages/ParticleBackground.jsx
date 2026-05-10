// import React from "react";
// import { useEffect, useState } from "react";
// import Particles from "@tsparticles/react";
// import { loadFull } from "tsparticles";

// function ParticlesBackground() {
//   const [init, setInit] = useState(false);

//   useEffect(() => {
//     loadFull().then(() => {
//       setInit(true);
//     });
//   }, []);

//   const particlesOptions = {
//     fullScreen: { enable: true, zIndex: -1 },

//     particles: {
//       number: {
//         value: 40,
//       },
//       color: {
//         value: "#00bfff",
//       },
//       opacity: {
//         value: 0.2,
//       },
//       size: {
//         value: { min: 4, max: 6 },
//       },
//       move: {
//         enable: true,
//         speed: 0.6,
//         direction: "top",
//         outModes: {
//           default: "out",
//         },
//       },
//     },

//     background: {
//       color: "transparent",
//     },
//   };

//   if (!init) return null;

//   return <Particles options={particlesOptions} />;
// }

// export default ParticlesBackground;