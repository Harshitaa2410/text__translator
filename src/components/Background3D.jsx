import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function Background3D({ isDark }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 45, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 45, damping: 25 });

  const layer1X = useTransform(smoothX, [-0.5, 0.5], [-24, 24]);
  const layer1Y = useTransform(smoothY, [-0.5, 0.5], [-24, 24]);
  const layer2X = useTransform(smoothX, [-0.5, 0.5], [30, -30]);
  const layer2Y = useTransform(smoothY, [-0.5, 0.5], [20, -20]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-700 ${
        isDark ? 'bg-animated-dark' : 'bg-animated-light'
      }`}
      style={{ perspective: '1200px' }}
    >
      {/* Subtle 3D perspective grid */}
      <div
        className={`absolute inset-0 opacity-20 ${
          isDark
            ? 'bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)]'
            : 'bg-[radial-gradient(rgba(79,70,229,0.18)_1px,transparent_1px)]'
        } [background-size:32px_32px]`}
      />

      {/* Blurred glowing orbs */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute inset-0"
      >
        <div
          className={`animate-orb-drift absolute -top-28 -left-24 h-[420px] w-[420px] rounded-full blur-[110px] ${
            isDark ? 'bg-indigo-600/35' : 'bg-indigo-400/35'
          }`}
        />
        <div
          className={`animate-orb-drift absolute top-1/3 -right-28 h-[460px] w-[460px] rounded-full blur-[120px] ${
            isDark ? 'bg-fuchsia-600/30' : 'bg-pink-400/30'
          }`}
          style={{ animationDelay: '-6s' }}
        />
        <div
          className={`animate-orb-drift absolute -bottom-32 left-1/4 h-[440px] w-[440px] rounded-full blur-[120px] ${
            isDark ? 'bg-cyan-500/25' : 'bg-sky-400/30'
          }`}
          style={{ animationDelay: '-12s' }}
        />
      </motion.div>

      {/* Floating 3D spheres & geometric shapes */}
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute inset-0"
      >
        {/* Top-left 3D purple sphere */}
        <div className="animate-float-3d absolute top-24 left-[8%] hidden sm:block">
          <div className="sphere-3d-purple h-20 w-20 rounded-full opacity-80" />
        </div>

        {/* Mid-right 3D blue sphere */}
        <div
          className="animate-float-reverse-3d absolute top-[46%] right-[7%] hidden md:block"
          style={{ animationDelay: '-3s' }}
        >
          <div className="sphere-3d-blue h-28 w-28 rounded-full opacity-75" />
        </div>

        {/* Bottom-left 3D pink sphere */}
        <div
          className="animate-float-3d absolute bottom-20 left-[12%] hidden md:block"
          style={{ animationDelay: '-7s' }}
        >
          <div className="sphere-3d-pink h-16 w-16 rounded-full opacity-80" />
        </div>

        {/* Floating 3D glass cube / diamond */}
        <div
          className="animate-float-reverse-3d absolute top-32 right-[14%] hidden lg:block"
          style={{ animationDelay: '-2s' }}
        >
          <div
            className={`h-24 w-24 rotate-45 rounded-2xl border backdrop-blur-md ${
              isDark
                ? 'border-white/20 bg-gradient-to-br from-white/15 to-purple-500/10 shadow-[0_20px_50px_rgba(168,85,247,0.25)]'
                : 'border-indigo-300/60 bg-gradient-to-br from-white/70 to-indigo-200/40 shadow-xl'
            }`}
          />
        </div>

        {/* 3D Orbital Ring */}
        <div className="animate-spin-3d absolute bottom-28 right-[18%] hidden lg:block">
          <div
            className={`h-40 w-40 rounded-full border-2 ${
              isDark
                ? 'border-cyan-400/25 shadow-[0_0_30px_rgba(34,211,238,0.18)]'
                : 'border-indigo-400/35 shadow-[0_0_30px_rgba(99,102,241,0.15)]'
            }`}
          />
        </div>

        {/* Small floating glass pill */}
        <div
          className="animate-float-3d absolute top-[62%] left-[5%] hidden lg:block"
          style={{ animationDelay: '-5s' }}
        >
          <div
            className={`h-14 w-14 -rotate-12 rounded-xl border backdrop-blur-md ${
              isDark
                ? 'border-pink-400/25 bg-pink-500/10'
                : 'border-pink-300/60 bg-pink-200/40'
            }`}
          />
        </div>
      </motion.div>
    </div>
  );
}
