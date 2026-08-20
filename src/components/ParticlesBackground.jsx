import { motion } from "framer-motion";

const particles = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  size: Math.random() * 3 + 1,
  left: Math.random() * 100,
  top: Math.random() * 100,
  duration: Math.random() * 4 + 3,
  delay: Math.random() * 4,
}));

export default function ParticlesBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-cyan-300"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            boxShadow: "0 0 8px rgba(34,211,238,0.8)",
          }}
          animate={{
            opacity: [0.15, 1, 0.15],
            scale: [0.7, 1.4, 0.7],
            y: [0, -20, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <div className="absolute left-[-15%] top-[10%] h-[450px] w-[450px] rounded-full bg-teal-500/10 blur-[120px]" />

      <div className="absolute right-[-15%] top-[30%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="absolute bottom-[-20%] left-[30%] h-[500px] w-[500px] rounded-full bg-teal-500/10 blur-[150px]" />
    </div>
  );
}