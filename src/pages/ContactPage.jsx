import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const ContactPage = () => {
  const [role, setRole] = useState('Recruiter');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="pt-32 pb-24 bg-[#F8FBFF] min-h-screen text-[#1A2340]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Side Header & Information matching Kayla Padilla Contact Page */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between space-y-8"
          >
            <div>
              <h1 className="text-4xl sm:text-6xl font-black text-[#1A2340] tracking-tight mb-4">
                Contact me!
              </h1>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1A2340]/90 mb-6">
                Have any questions? Fill out the form and I'll get you a response soon!
              </h2>
              <p className="text-[#1A2340]/70 text-base leading-relaxed mb-6">
                Feel free to ask / inquire about anything (projects, internships, competitive programming, tech stack, etc.). Hoping to be a resource and be of help in your journey in any way possible.
              </p>
              <p className="text-[#1A2340]/70 text-base leading-relaxed mb-8">
                Similarly, please use this form or email directly if your message regards a recruitment or project opportunity.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="bg-white border border-[#9BC8FF]/60 p-8 rounded-2xl shadow-xl space-y-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF]">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Email</h4>
                  <a href="mailto:pranshubodara200@gmail.com" className="text-[#1A2340] font-bold text-base hover:text-[#3B78C8] transition-colors">
                    pranshubodara200@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF]">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Phone</h4>
                  <a href="tel:+919712051337" className="text-[#1A2340] font-bold text-base hover:text-[#3B78C8] transition-colors">
                    +91 9712051337
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF]">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">Location</h4>
                  <p className="text-[#1A2340] font-bold text-base">
                    PDEU, Gandhinagar, Gujarat
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side Form matching Kayla Padilla Contact Page Form Layout */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="bg-white border border-[#9BC8FF]/60 p-8 sm:p-10 rounded-3xl shadow-xl space-y-6">
              {submitted && (
                <div className="p-4 bg-[#D9ECFF] border border-[#9BC8FF] text-[#1A2340] text-sm font-semibold rounded-xl text-center">
                  Thank you! Your message has been sent successfully.
                </div>
              )}

              {/* First Name & Last Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-3">
                  Name (required)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                      placeholder="First Name" 
                    />
                  </div>
                  <div>
                    <input 
                      type="text" 
                      required 
                      className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                      placeholder="Last Name" 
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-2">
                  Email (required)
                </label>
                <input 
                  type="email" 
                  id="email" 
                  required 
                  className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                  placeholder="john@example.com" 
                />
              </div>

              {/* Which are you? (Radio Selection matching screenshot 1) */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-3">
                  Which are you? (required)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {['Student', 'Recruiter', 'Company', 'Other'].map((option) => (
                    <label 
                      key={option} 
                      className={`flex items-center space-x-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                        role === option 
                          ? 'bg-[#D9ECFF] border-[#3B78C8] text-[#1A2340] font-bold' 
                          : 'bg-[#F8FBFF] border-[#9BC8FF] text-[#1A2340]/70 hover:border-[#3B78C8]'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="role" 
                        value={option} 
                        checked={role === option} 
                        onChange={() => setRole(option)} 
                        className="accent-[#3B78C8]" 
                      />
                      <span className="text-sm">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-[#1A2340] mb-2">
                  Message (required)
                </label>
                <textarea 
                  id="message" 
                  rows="5" 
                  required 
                  className="w-full bg-[#F8FBFF] border border-[#9BC8FF] rounded-xl px-4 py-3 text-[#1A2340] text-sm focus:outline-none focus:border-[#3B78C8] focus:ring-1 focus:ring-[#3B78C8] transition-all placeholder-[#1A2340]/40" 
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center bg-[#1A2340] hover:bg-[#3B78C8] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all text-sm tracking-wide"
              >
                Send Message <FaPaperPlane className="ml-2 text-xs" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;
