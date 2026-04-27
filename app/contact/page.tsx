import { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { ContactForm } from '@/components/ContactForm'
import { MotionDiv } from '@/components/ui/motion-components'
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact Us - Sehat Laboratory',
  description: 'Get in touch with Sehat Laboratory for appointments, inquiries, and medical testing services. Contact us via phone, email, or visit our location.',
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone',
    details: ['+1 234 567 8900', '+1 234 567 8901'],
    description: 'Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-6PM'
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['info@sehatlab.com', 'support@sehatlab.com'],
    description: 'We respond within 24 hours'
  },
  {
    icon: MapPin,
    title: 'Address',
    details: ['123 Medical Street', 'Healthcare City, HC 12345', 'United States'],
    description: 'Free parking available'
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Monday - Friday: 8:00 AM - 8:00 PM', 'Saturday: 9:00 AM - 6:00 PM', 'Sunday: 9:00 AM - 6:00 PM'],
    description: 'Emergency services available 24/7'
  }
]

const faqs = [
  {
    question: 'Do I need an appointment for tests?',
    answer: 'While walk-ins are welcome, we recommend booking an appointment to minimize waiting time and ensure availability of required services.'
  },
  {
    question: 'How long does it take to get test results?',
    answer: 'Most routine test results are available within 24-48 hours. Complex tests may take 3-7 days. You will receive notifications when your results are ready.'
  },
  {
    question: 'Do you accept insurance?',
    answer: 'Yes, we accept most major insurance plans. Please contact us with your insurance details to confirm coverage before your visit.'
  },
  {
    question: 'What preparation is needed for blood tests?',
    answer: 'Some tests require fasting for 8-12 hours. We will provide specific instructions when you book your appointment.'
  },
  {
    question: 'Can I get my results online?',
    answer: 'Yes, we provide secure online access to your test results through our patient portal. You can also receive results via email or pick them up at our facility.'
  }
]

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Get in <span className="text-blue-600 dark:text-blue-400">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Have questions about our services? Need to book an appointment? 
              Our team is here to help you with all your healthcare needs.
            </p>
          </MotionDiv>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Contact Information
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Reach out to us through any of these convenient channels
            </p>
          </MotionDiv>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <MotionDiv
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex p-4 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
                  <info.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {info.title}
                </h3>
                <div className="space-y-2 mb-3">
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-700 dark:text-gray-300">
                      {detail}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {info.description}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Map and Form */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <MotionDiv
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Visit Our Location
              </h3>
              <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-96 flex items-center justify-center mb-6">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-xl text-gray-600 dark:text-gray-300 mb-2">
                    Interactive Map
                  </p>
                  <p className="text-gray-500 dark:text-gray-400">
                    123 Medical Street, Healthcare City
                  </p>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Getting Here
                </h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">By Car</p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Free parking available on-site. Accessible via Highway 101.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Public Transit</p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Bus routes 15, 22, and 34 stop nearby. Metro station 5 blocks away.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Wheelchair Access</p>
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        Full wheelchair accessibility with ramps and elevators.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </MotionDiv>

            {/* Quick Contact */}
            <MotionDiv
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Quick Contact Options
              </h3>
              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Book Appointment
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        Schedule your test or consultation online
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Emergency Services
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        24/7 emergency testing services
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Insurance Verification
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        Check your insurance coverage
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        Patient Portal
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        Access your results and medical records
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* FAQs */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Quick answers to common questions about our services
            </p>
          </MotionDiv>
          
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <MotionDiv
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="mb-4"
              >
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {faq.answer}
                  </p>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
