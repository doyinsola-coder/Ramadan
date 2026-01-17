import React from 'react';
import { motion } from 'framer-motion';
import { FaMosque, FaBook, FaPrayingHands, FaChartLine, FaMoon, FaStar, FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const RamadanCompanion = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 pt-20 sm:pt-24 md:pt-28">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="space-y-6 sm:space-y-8 text-center lg:text-left"
          >
            <div className="flex items-center gap-2 sm:gap-3 justify-center lg:justify-start">
              <FaMoon className="text-3xl sm:text-4xl lg:text-5xl text-yellow-600" />
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-600">
                Ramadan Companion
              </h1>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Your Guide to Living Ramadan with Purpose
            </h2>
            
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed">
              A comprehensive platform designed to help Muslims track their worship, build spiritual consistency, and make every day of Ramadan count through intentional practice and meaningful reflection.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 sm:px-8 lg:px-10 py-3 sm:py-4 bg-yellow-600 text-black rounded-md font-bold text-base sm:text-lg inline-flex items-center gap-2 sm:gap-3 group mx-auto lg:mx-0"
            >
              Start Your Journey
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] bg-neutral-900 rounded-lg overflow-hidden border border-yellow-600/30">
              <div className="absolute inset-0 flex items-center justify-center">
                <FaMosque className="text-[120px] sm:text-[160px] lg:text-[200px] text-yellow-600/20" />
              </div>
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center p-4 sm:p-6 lg:p-8">
                  <FaStar className="text-4xl sm:text-5xl lg:text-6xl text-yellow-600 mx-auto mb-3 sm:mb-4" />
                  <p className="text-lg sm:text-xl lg:text-2xl font-bold text-yellow-600">Track Your Spiritual Growth</p>
                  <p className="text-sm sm:text-base text-gray-300 mt-2">Every day, every prayer, every good deed</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* What You Can Do Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-neutral-900">
        <div className="max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4">
              What You Can Do with <span className="text-yellow-600">Ramadan Companion</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 max-w-3xl mx-auto px-4">
              Everything you need to make this Ramadan your most spiritually fulfilling journey
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-20 lg:mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative h-[280px] sm:h-[350px] lg:h-[400px] bg-black rounded-lg overflow-hidden border border-yellow-600/30">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FaBook className="text-[100px] sm:text-[140px] lg:text-[180px] text-yellow-600/20" />
                </div>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center p-4 sm:p-6 lg:p-8">
                    <FaCheckCircle className="text-3xl sm:text-4xl lg:text-5xl text-yellow-600 mx-auto mb-2 sm:mb-3" />
                    <p className="text-lg sm:text-xl font-bold">Daily Worship Tracker</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4 sm:space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">Track Your Daily Worship</h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Monitor your Quran recitation, hadith reading, night prayers, dhikr sessions, and acts of charity. Set personal goals and mark them as complete each day to build consistency throughout the blessed month.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                The tracker is designed to be simple yet comprehensive, helping you stay accountable without overwhelming you with complexity.
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-16 sm:mb-20 lg:mb-24">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4 sm:space-y-6 order-2 lg:order-1"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">Visualize Your Progress</h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                See your spiritual journey come to life through beautiful charts and analytics. Track your consistency across the week, view your activity distribution, and celebrate your growing streak.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Visual feedback helps you stay motivated and shows you exactly where you're excelling and where you can improve your spiritual practice.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="relative h-[280px] sm:h-[350px] lg:h-[400px] bg-black rounded-lg overflow-hidden border border-yellow-600/30">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FaChartLine className="text-[100px] sm:text-[140px] lg:text-[180px] text-yellow-600/20" />
                </div>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center p-4 sm:p-6 lg:p-8">
                    <FaChartLine className="text-3xl sm:text-4xl lg:text-5xl text-yellow-600 mx-auto mb-2 sm:mb-3" />
                    <p className="text-lg sm:text-xl font-bold">Progress Analytics</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative h-[280px] sm:h-[350px] lg:h-[400px] bg-black rounded-lg overflow-hidden border border-yellow-600/30">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FaPrayingHands className="text-[100px] sm:text-[140px] lg:text-[180px] text-yellow-600/20" />
                </div>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center p-4 sm:p-6 lg:p-8">
                    <FaStar className="text-3xl sm:text-4xl lg:text-5xl text-yellow-600 mx-auto mb-2 sm:mb-3" />
                    <p className="text-lg sm:text-xl font-bold">Islamic Knowledge</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4 sm:space-y-6"
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">Learn Authentic Islamic Guidance</h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Access comprehensive knowledge about the rulings of fasting, the sunnahs of Ramadan, things that nullify your fast, and common mistakes to avoid. All content is based on authentic Islamic sources.
              </p>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                Understanding the spiritual significance and practical rules helps you worship with confidence and sincerity, maximizing the blessings of this sacred month.
              </p>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Why Section */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12 sm:mb-16 lg:mb-20"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4">
              Why <span className="text-yellow-600">Ramadan Companion</span> Matters
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {[
              {
                icon: <FaCheckCircle className="text-4xl sm:text-5xl text-yellow-600" />,
                title: 'Build Consistency',
                description: 'Develop lasting spiritual habits through daily tracking and visual progress that motivates you to maintain your streak'
              },
              {
                icon: <FaMoon className="text-4xl sm:text-5xl text-yellow-600" />,
                title: 'Stay Intentional',
                description: 'Make every day count with structured goals, reminders, and reflections that keep you focused on spiritual growth'
              },
              {
                icon: <FaStar className="text-4xl sm:text-5xl text-yellow-600" />,
                title: 'Maximize Blessings',
                description: 'Learn authentic Islamic guidance to ensure your worship is accepted and your Ramadan is truly transformative'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center space-y-3 sm:space-y-4 p-6 sm:p-8 bg-neutral-900 rounded-lg border border-yellow-600/20"
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-xl sm:text-2xl font-bold">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-neutral-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <FaMoon className="text-5xl sm:text-6xl lg:text-7xl text-yellow-600 mx-auto" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold px-4">
              Begin Your Most Meaningful Ramadan
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-400 px-4">
              Join Muslims worldwide who are making this Ramadan intentional, purposeful, and transformative
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 sm:px-10 lg:px-12 py-4 sm:py-5 bg-yellow-600 text-black rounded-md font-bold text-base sm:text-lg lg:text-xl inline-flex items-center gap-2 sm:gap-3 group"
            >
              Get Started Now
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default RamadanCompanion;