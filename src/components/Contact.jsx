import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-20 bg-[#F8FBFF] border-t border-[#9BC8FF]/40 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B78C8] bg-[#D9ECFF] px-3.5 py-1.5 rounded-full border border-[#9BC8FF]">
            Let's Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1A2340] mt-3 mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-[#3B78C8] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10 max-w-5xl mx-auto">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/3 flex flex-col justify-between space-y-6"
          >
            <div className="bg-white border border-[#9BC8FF]/60 p-8 rounded-2xl shadow-md h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-black text-[#1A2340] mb-2">Contact Details</h3>
                <p className="text-[#1A2340]/70 text-sm mb-8">
                  Feel free to reach out for collaborations, project inquiries, or just to say hello!
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF] mt-0.5">
                      <FaEnvelope size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Email</h4>
                      <a href="mailto:pranshubodara200@gmail.com" className="text-[#1A2340] font-bold text-sm hover:text-[#3B78C8] transition-colors">
                        pranshubodara200@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF] mt-0.5">
                      <FaPhone size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Phone</h4>
                      <a href="tel:+919712051337" className="text-[#1A2340] font-bold text-sm hover:text-[#3B78C8] transition-colors">
                        +91 9712051337
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF] mt-0.5">
                      <FaMapMarkerAlt size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Location</h4>
                      <p className="text-[#1A2340] font-bold text-sm">
                        PDEU, Gandhinagar, Gujarat
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <form onSubmit={handleSubmit} className="bg-white border border-[#9BC8FF]/60 p-8 sm:p-10 rounded-2xl shadow-md flex flex-col space-y-6">
              {submitted && (
                <div className="p-4 bg-[#D9ECFF] border border-[#9BC8FF] text-[#1A2340] text-sm font-semibold rounded-xl text-center">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-2">
                    Your Name
                  </label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-2">
                    Your Email
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-2">
                  Message
                </label>
                <textarea 
                  id="message" 
                  rows="5" 
                  required 
                  className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                  placeholder="Hello Pranshu, I would like to..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#1A2340] hover:bg-[#3B78C8] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all duration-200 text-sm tracking-wide"
              >
                Send Message <FaPaperPlane className="ml-2 text-xs" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
