
import { FaTwitter, FaLinkedin, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const socials = [
  { Icon: FaTwitter, label: "X", href: "https://x.com/varu13029" },
  { Icon: FaLinkedin, label: "Linkedin", href: "https://linkedin.com/in/varun-tomar790 " },
  { Icon: FaGithub, label: "Github", href: "https://github.com/varu63" }
]
const glowVariant = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0 rgba(0,0,0,0))" },
  hover: {
    scale: 1.2, y: -3, filter: "drop-shadow(0 0 8px rgba(13 ,88 , 204 , 0.9)) drop-shadow(0 0 18px rgba(16 ,185,129,0.8))", transition: { type: "spring", stiffness: 300, damping: 15 }
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } }
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black ">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_70%_35%,rgba(13,88,202,0.35), transparent_70%)]"/>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_55%_at_30%_70%,rgba(16,185,129,0.35), transparent_70%)]"/>
      <motion.div className="relative z-10 px-4 sm:px-8  lg:px-10 flex flex-col items-center text-center space-y-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        <h1 className="font-semibold leading-none text-white text-center select-none"
          style={{
            fontSize: "clamp(3rem,5vw,14rem)",
            letterSpacing: "0.02em",
            lineHeight: 0.9,
            padding: "0 3vw",
            whiteSpace: "nowrap",
            textShadow: "0 2px 18px rgba(0,0,0,0.45)"
          }}>
          Varun Tomar
        </h1>
        <div className="h-[3px] w-24 md:w-32 rounded-full bg-gradient-to-r from-[#0d58cc] via-cyan-300 to-emerald-400 " />

        <div className="flex gap-5 text-2xl md:text-3xl ">
          {socials.map(({ Icon, label, href }) => (
            <motion.a
              href={href}
              key={label}
              target="blank"
              aria-label={label}
              rel="noopener noreferrer"
              variants={glowVariant}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              className=" text-gray-300 "
            >
              <Icon />
            </motion.a>
            ))}
        </div>

        <p className=" text-gray-300 italic max-w-xl">
          Succes is when preparation meets opporunity
        </p>
        <p className="text-xs text-gray-400">
          &copy;{new Date().getFullYear()} Varun Tomar. All rights reserved
        </p>
      </motion.div>

    </footer>
  )
}
