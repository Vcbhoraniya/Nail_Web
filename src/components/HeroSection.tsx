
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';
export function HeroSection() {
  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#F9E4E4] rounded-full blur-[100px] opacity-60 translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5C6C6] rounded-full blur-[80px] opacity-40 -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}>

          {/* <span className="inline-block py-1 px-3 rounded-full bg-white/60 backdrop-blur-sm border border-[#F5C6C6] text-[#B76E79] text-sm font-medium tracking-wider mb-6">
            EST. 2024 • PREMIUM NAIL STUDIO
          </span> */}

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-[#2D2D2D] leading-[1.1] mb-6">
            Artistry at Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B76E79] to-[#D4A5A5] italic pr-2">
              Fingertips
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the perfect blend of luxury care and creative expression.
            From minimalist designs to intricate masterpieces, we bring your
            vision to life.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              onClick={scrollToBooking}
              className="group">

              Book Your Appointment
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
              document.getElementById('gallery')?.scrollIntoView({
                behavior: 'smooth'
              })
              }>

              View Portfolio
            </Button>
          </div>
        </motion.div>

        {/* Floating Decorative Images (CSS-only placeholders for now) */}
        <motion.div
          initial={{
            opacity: 0,
            x: -50
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            delay: 0.5,
            duration: 1
          }}
          className="hidden lg:block absolute top-1/2 -translate-y-1/2 left-0 -ml-12 w-48 h-64 bg-white p-2 shadow-xl rotate-[-6deg] rounded-lg">

          {/* <div className="w-full h-full bg-[#F9E4E4] rounded overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#F9E4E4] to-[#E8C4C4]" />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="font-serif text-[#B76E79] text-sm italic">
                Classic Elegance
              </p>
            </div>
          </div> */}
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 50
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            delay: 0.7,
            duration: 1
          }}
          className="hidden lg:block absolute top-1/2 -translate-y-1/2 right-0 -mr-12 w-48 h-64 bg-white p-2 shadow-xl rotate-[6deg] rounded-lg">

          <div className="w-full h-full bg-[#2D2D2D] rounded overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4A4A4A] to-[#2D2D2D]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-[#B76E79] rounded-full opacity-50" />
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="font-serif text-white text-sm italic">Modern Art</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}