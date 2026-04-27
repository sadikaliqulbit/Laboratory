'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Activity, 
  Bone, 
  Brain, 
  Heart, 
  Microscope, 
  TestTube,
  ArrowRight,
  Clock,
  Award
} from 'lucide-react'

const services = [
  {
    id: 'blood-test',
    icon: TestTube,
    title: 'Blood Test',
    description: 'Comprehensive blood analysis for accurate diagnosis and health monitoring.',
    features: ['Complete Blood Count', 'Lipid Profile', 'Glucose Testing', 'Liver Function'],
    price: 'From $50',
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 'x-ray',
    icon: Bone,
    title: 'X-Ray',
    description: 'Advanced digital X-ray imaging for precise bone and chest examination.',
    features: ['Digital Imaging', 'Low Radiation', 'Quick Results', 'Expert Radiologists'],
    price: 'From $100',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'mri',
    icon: Brain,
    title: 'MRI',
    description: 'High-resolution magnetic resonance imaging for detailed body scans.',
    features: ['3D Imaging', 'No Radiation', 'Detailed Analysis', 'Comfortable Experience'],
    price: 'From $500',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'full-body',
    icon: Activity,
    title: 'Full Body Checkup',
    description: 'Complete health screening package for comprehensive wellness assessment.',
    features: ['50+ Tests', 'Expert Consultation', 'Health Report', 'Follow-up Support'],
    price: 'From $300',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'ecg',
    icon: Heart,
    title: 'ECG',
    description: 'Electrocardiogram testing for heart health assessment and monitoring.',
    features: ['12-Lead ECG', 'Cardiologist Review', 'Immediate Results', 'Heart Health Report'],
    price: 'From $75',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'pathology',
    icon: Microscope,
    title: 'Pathology',
    description: 'Detailed tissue and cellular analysis for accurate disease diagnosis.',
    features: ['Biopsy Analysis', 'Histopathology', 'Cytopathology', 'Expert Pathologists'],
    price: 'From $150',
    color: 'from-yellow-500 to-orange-500'
  }
]

export function ServicesSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our <span className="text-blue-600 dark:text-blue-400">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We offer a comprehensive range of medical testing services using state-of-the-art 
            technology and experienced healthcare professionals.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Header with gradient */}
                <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                
                <div className="p-6">
                  {/* Icon */}
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${service.color} mb-4`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center text-sm text-gray-600 dark:text-gray-400"
                      >
                        <div className="w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price and CTA */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                      {service.price}
                    </span>
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm group"
                    >
                      Book Now
                      <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need a Custom Test Package?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            We can create personalized testing packages based on your specific health needs and requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get Custom Package
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all"
            >
              View All Services
            </Link>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
              <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Quick Results
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Get your test results within 24-48 hours for most tests
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex p-3 bg-green-100 dark:bg-green-900 rounded-lg mb-4">
              <Award className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Certified Lab
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Fully accredited and certified by medical authorities
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex p-3 bg-purple-100 dark:bg-purple-900 rounded-lg mb-4">
              <Activity className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Expert Team
            </h4>
            <p className="text-gray-600 dark:text-gray-300">
              Experienced healthcare professionals and technicians
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
