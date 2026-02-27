import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Input, TextArea } from './ui/Input';
import { MapPin, Phone, Mail, Clock, CheckCircle } from 'lucide-react';
export function BookingSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    // Simple validation
    const newErrors: Record<string, string> = {};
    if (!data.name) newErrors.name = 'Name is required';
    if (!data.email || !String(data.email).includes('@'))
    newErrors.email = 'Valid email is required';
    if (!data.phone) newErrors.phone = 'Phone is required';
    if (!data.service) newErrors.service = 'Please select a service';
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };
  return (
    <section id="booking" className="py-24 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#2D2D2D] mb-4">
            Book Appointment
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready for your transformation? Fill out the form below and we'll get
            back to you to confirm your slot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Contact Info Side */}
          <div className="lg:col-span-2 bg-[#2D2D2D] p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-serif text-2xl font-bold mb-8">
                Studio Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-[#B76E79] w-6 h-6 mt-1" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-gray-400 text-sm">
                      Block No.102, Balaji Hills,
                <br />
                      B/H Krishna School,Ravapar-Ghunda Road,
                      <br />
                      Morbi 363641
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
  <Phone className="text-[#B76E79] w-6 h-6 mt-1" />
  <div>
    <p className="font-medium">Phone</p>
    <a
      href="tel:+917862825472"
      className="text-gray-400 text-sm hover:text-white transition"
    >
      (+91) 7862825472
    </a>
  </div>
</div>

                {/* <div className="flex items-start gap-4">
                  <Mail className="text-[#B76E79] w-6 h-6 mt-1" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-400 text-sm">
                      hello@macknailart.com
                    </p>
                  </div>
                </div> */}
                <div className="flex items-start gap-4">
  <img
    src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
    alt="WhatsApp"
    className="w-6 h-6 mt-1"
  />
  <div>
    <p className="font-medium">WhatsApp</p>
    <a
      href="https://wa.me/917862825472"
      target="_blank"
      rel="noopener noreferrer"
      className="text-gray-400 text-sm hover:text-white transition"
    >
      Chat on WhatsApp
    </a>
  </div>
</div>

                <div className="flex items-start gap-4">
                  <Clock className="text-[#B76E79] w-6 h-6 mt-1" />
                  <div>
                    <p className="font-medium">Time:</p>
                    <p className="text-gray-400 text-sm">
                     Any Time (24/7) 
                    </p>
                  </div>
                </div>
              </div>
            </div>

            Decorative circles
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#B76E79]/20 rounded-full translate-y-1/3 -translate-x-1/3" />
          </div>

          {/* Form Side */}
          <div className="lg:col-span-3 p-10">
            {isSuccess ?
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9
              }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              className="h-full flex flex-col items-center justify-center text-center py-12">

                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#2D2D2D] mb-4">
                  Request Sent!
                </h3>
                <p className="text-gray-600 max-w-md">
                  Thank you for booking with Mack Nail Art. We've received your
                  request and will contact you shortly to confirm your
                  appointment time.
                </p>
                <Button
                variant="outline"
                className="mt-8"
                onClick={() => setIsSuccess(false)}>

                  Book Another
                </Button>
              </motion.div> :

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                  label="Full Name"
                  name="name"
                  placeholder="Jane Doe"
                  error={errors.name} />

                  <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="(555) 000-0000"
                  error={errors.phone} />

                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  placeholder="jane@example.com"
                  error={errors.email} />

                  <div>
                    <label
                    htmlFor="service"
                    className="block text-sm font-medium text-[#2D2D2D] mb-1.5">

                      Service
                    </label>
                    <select
                    id="service"
                    name="service"
                    className={`
                        w-full px-4 py-3 rounded-lg border bg-white/50 backdrop-blur-sm transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-[#B76E79] focus:border-transparent
                        ${errors.service ? 'border-red-500' : 'border-gray-200'}
                      `}>

                      <option value="">Select a service...</option>
                      <option value="manicure">Classic Manicure ($35)</option>
                      <option value="gel">Gel Extensions ($65)</option>
                      <option value="art">Nail Art Design ($45+)</option>
                      <option value="pedicure">Spa Pedicure ($55)</option>
                      <option value="dip">Dip Powder ($50)</option>
                    </select>
                    {errors.service &&
                  <p className="mt-1 text-sm text-red-500">
                        {errors.service}
                      </p>
                  }
                  </div>
                </div>

                <Input label="Preferred Date" name="date" type="date" />

                <TextArea
                label="Message / Design Ideas"
                name="message"
                placeholder="Tell us about the design you have in mind..." />


                <Button
                type="submit"
                variant="primary"
                className="w-full"
                size="lg"
                isLoading={isSubmitting}>

                  Request Appointment
                </Button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>);

}