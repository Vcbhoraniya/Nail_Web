
import { motion } from 'framer-motion';
import { Sparkles, Palette, Heart, Star, Gem, Scissors } from 'lucide-react';
const services = [
{
  icon: Sparkles,
  title: 'Classic Manicure',
  price: '$35',
  description:
  'Essential nail care including shaping, cuticle work, massage, and your choice of polish.'
},
{
  icon: Gem,
  title: 'Gel Extensions',
  price: '$65',
  description:
  'Add length and strength with our premium gel extensions. Natural look and long-lasting wear.'
},
{
  icon: Palette,
  title: 'Nail Art Design',
  price: '$45+',
  description:
  'Custom hand-painted designs, from minimal lines to intricate portraits. Price varies by complexity.'
},
{
  icon: Heart,
  title: 'Spa Pedicure',
  price: '$55',
  description:
  'The ultimate relaxation. Includes soak, scrub, mask, hot towel wrap, and extended massage.'
},
{
  icon: Star,
  title: 'Dip Powder',
  price: '$50',
  description:
  'Durable, long-lasting color that adds strength to natural nails without UV light exposure.'
},
{
  icon: Scissors,
  title: 'Nail Repair',
  price: '$25',
  description:
  'Fix a broken nail or reinforce weak ones with silk wrap or gel overlay techniques.'
}];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-[#B76E79] mx-auto rounded-full mb-6" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            We use only the highest quality products to ensure the health and
            beauty of your nails.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) =>
          <motion.div
            key={service.title}
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1,
              duration: 0.5
            }}
            className="group bg-[#FFF8F0] p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-transparent hover:border-[#F5C6C6]">

              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#B76E79] mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                <service.icon size={24} />
              </div>
              <div className="flex justify-between items-baseline mb-3">
                <h3 className="font-serif text-xl font-bold text-[#2D2D2D]">
                  {service.title}
                </h3>
                <span className="text-[#B76E79] font-semibold">
                  {service.price}
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}