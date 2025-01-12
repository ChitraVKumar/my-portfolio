import { RiReactjsLine } from "react-icons/ri"; // React.js
import { SiDjango } from "react-icons/si"; // Django
import { SiFlask } from "react-icons/si"; // Flask
import { FaNodeJs } from "react-icons/fa"; // Node.js
import { SiMysql } from "react-icons/si"; // MySQL
import { SiMongodb } from "react-icons/si"; // MongoDB
import { BiLogoPostgresql } from "react-icons/bi"; // PostgreSQL
import { SiPython } from "react-icons/si"; // Python
// import { SiAws } from "react-icons/si"; // AWS
// import { SiJenkins } from "react-icons/si"; // Jenkins
// import { SiDocker } from "react-icons/si"; // Docker
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
        y: [10, -10],
    transition: {
        duration: duration,
        ease: "linear",
        repeat: Infinity,
        repeatType: "reverse",
        }
    },
});



const Techs = () => {
  return (
    <div className="border-b border-neutral-800 pb-24">
        <motion.h1
            whileInView={{opacity: 1, y: 0}}
            initial={{opacity: 0, y: -100}}
            transition={{duration: 1.5}} 
            className="my-20 text-center text-4xl">Technologies</motion.h1>
        <motion.div 
            whileInView={{opacity: 1, x: 0}}
            initial={{opacity: 0, x: -100}}
            transition={{duration: 1.5}}
            className="flex flex-wrap items-center justify-center gap-4">
            <motion.div 
                variants={iconVariants(2.5)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <RiReactjsLine className="text-7xl text-cyan-400" />
            </motion.div>
            <motion.div 
                variants={iconVariants(3)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiDjango className="text-7xl text-green-500" />
            </motion.div>
            <motion.div 
                variants={iconVariants(5)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiFlask className="text-7xl text-gray-500" />
            </motion.div>
            <motion.div 
                variants={iconVariants(2)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <FaNodeJs className="text-7xl text-green-600" />
            </motion.div>
            <motion.div 
                variants={iconVariants(6)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiMysql className="text-7xl text-blue-600" />
            </motion.div>
            <motion.div 
                variants={iconVariants(4)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiMongodb className="text-7xl text-green-400" />
            </motion.div>
            <motion.div 
                variants={iconVariants(1)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <BiLogoPostgresql className="text-7xl text-blue-500" />
            </motion.div>
            <motion.div 
                variants={iconVariants(2)}
                initial="initial"
                animate="animate"
                className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiPython className="text-7xl text-yellow-400" />
            </motion.div>
            {/* <div className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiAws className="text-7xl text-orange-400" />
            </div>
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiJenkins className="text-7xl text-red-500" />
            </div>
            <div className="rounded-2xl border-4 border-neutral-800 p-4">
                <SiDocker className="text-7xl text-blue-400" />
            </div> */}
        </motion.div>
    </div>
  );
};

export default Techs;