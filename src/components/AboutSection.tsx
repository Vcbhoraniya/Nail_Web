
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="w-full lg:w-1/2 relative">

            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              {/* Placeholder for Artist Image */}
              <div className="w-full h-full bg-[#F5C6C6] relative">
                <div className="absolute inset-0 bg-gradient-to-t from-[#B76E79]/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-4xl text-white/50 italic">
                    Mackenzie
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-[#FFF8F0] rounded-full -z-10" />
            <div className="absolute -top-8 -left-8 w-32 h-32 border-2 border-[#B76E79]/30 rounded-full -z-10" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="w-full lg:w-1/2">

            <span className="text-[#B76E79] font-medium tracking-wider text-sm uppercase mb-2 block">
              Meet the Artist
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-6">
              Passion for Perfection
            </h2>
            <div className="w-20 h-1 bg-[#B76E79] mb-8" />

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Hi, I'm Mack. With over 8 years of experience in the nail
              industry, I founded Mack Nail Art with a simple mission: to turn
              every manicure into a masterpiece.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              I specialize in detailed hand-painted art and healthy natural nail
              care. My studio is a sanctuary where you can relax, unwind, and
              leave feeling confident and polished.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
              'Certified Master Nail Technician',
              'Specialist in Japanese Gel',
              'Sanitation & Safety First',
              'Premium, Non-Toxic Products'].
              map((item) =>
              <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#B76E79] w-5 h-5 flex-shrink-0" />
                  <span className="text-[#2D2D2D] font-medium">{item}</span>
                </div>
              )}
            </div>

            <div className="p-6 bg-[#FFF8F0] rounded-xl border border-[#F9E4E4] italic text-gray-700 font-serif">
              "Nail art is not just about color; it's about expression. Your
              hands tell a story, let's make it beautiful."
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}