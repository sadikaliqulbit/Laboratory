import { Metadata } from 'next'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { MotionDiv } from '@/components/ui/motion-components'
import { 
  TestTube, 
  Bone, 
  Brain, 
  Activity, 
  Heart, 
  Microscope,
  Clock,
  Award,
  Shield,
  Users,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services - Sehat Laboratory',
  description: 'Comprehensive medical testing services including blood tests, X-rays, MRI, ECG, pathology, and full body checkups.',
}

const services = [
  {
    id: 'blood-test',
    icon: TestTube,
    title: 'Blood Test',
    description: 'Comprehensive blood analysis for accurate diagnosis and health monitoring.',
    detailedDescription: 'Our blood testing services cover a wide range of diagnostic tests including complete blood count, lipid profiles, glucose testing, liver function tests, kidney function tests, and specialized biomarkers. All tests are performed using state-of-the-art automated analyzers ensuring high accuracy and quick turnaround time.',
    features: ['Complete Blood Count', 'Lipid Profile', 'Glucose Testing', 'Liver Function', 'Kidney Function', 'Thyroid Tests'],
    price: 'From $50',
    duration: '15-30 minutes',
    preparation: 'Fasting required for some tests',
    color: 'from-red-500 to-pink-500'
  },
  {
    id: 'x-ray',
    icon: Bone,
    title: 'X-Ray',
    description: 'Advanced digital X-ray imaging for precise bone and chest examination.',
    detailedDescription: 'Digital X-ray services provide high-quality imaging with reduced radiation exposure. Our experienced radiologists perform and interpret various X-ray studies including chest X-rays, bone X-rays, abdominal X-rays, and specialized contrast studies. Results are available within hours.',
    features: ['Digital Imaging', 'Low Radiation', 'Quick Results', 'Expert Radiologists', 'Contrast Studies', 'Portable X-ray'],
    price: 'From $100',
    duration: '15-45 minutes',
    preparation: 'Remove jewelry and metal objects',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'mri',
    icon: Brain,
    title: 'MRI',
    description: 'High-resolution magnetic resonance imaging for detailed body scans.',
    detailedDescription: 'Magnetic Resonance Imaging (MRI) provides detailed images of organs, tissues, and structures without using ionizing radiation. Our advanced 1.5T MRI machine offers superior image quality for neurological, musculoskeletal, abdominal, and cardiovascular imaging.',
    features: ['3D Imaging', 'No Radiation', 'Detailed Analysis', 'Comfortable Experience', 'Contrast-Enhanced', 'Wide Bore Scanner'],
    price: 'From $500',
    duration: '30-90 minutes',
    preparation: 'Remove metal objects, inform about implants',
    color: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'full-body',
    icon: Activity,
    title: 'Full Body Checkup',
    description: 'Complete health screening package for comprehensive wellness assessment.',
    detailedDescription: 'Our comprehensive full body checkup packages include over 50 tests covering all major body systems. Each package includes blood tests, imaging studies, cardiac evaluation, and specialist consultations. Personalized health reports and follow-up recommendations are provided.',
    features: ['50+ Tests', 'Expert Consultation', 'Health Report', 'Follow-up Support', 'Priority Service', 'Digital Reports'],
    price: 'From $300',
    duration: '2-4 hours',
    preparation: 'Overnight fasting required',
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'ecg',
    icon: Heart,
    title: 'ECG',
    description: 'Electrocardiogram testing for heart health assessment and monitoring.',
    detailedDescription: 'Electrocardiogram (ECG) testing records the electrical activity of your heart to detect various heart conditions. We offer resting ECG, stress ECG, and Holter monitoring services. Our cardiologists provide immediate interpretation and recommendations.',
    features: ['12-Lead ECG', 'Cardiologist Review', 'Immediate Results', 'Stress Testing', 'Holter Monitoring', 'Heart Health Report'],
    price: 'From $75',
    duration: '10-30 minutes',
    preparation: 'Avoid heavy exercise before test',
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 'pathology',
    icon: Microscope,
    title: 'Pathology',
    description: 'Detailed tissue and cellular analysis for accurate disease diagnosis.',
    detailedDescription: 'Our pathology services include histopathology, cytopathology, and molecular pathology. Expert pathologists examine tissue samples, biopsies, and cellular specimens to diagnose various diseases including cancer. We use advanced staining techniques and molecular markers.',
    features: ['Biopsy Analysis', 'Histopathology', 'Cytopathology', 'Expert Pathologists', 'Molecular Testing', 'Second Opinion'],
    price: 'From $150',
    duration: '3-7 days',
    preparation: 'Follow specific instructions for sample collection',
    color: 'from-yellow-500 to-orange-500'
  }
]

const benefits = [
  {
    icon: Clock,
    title: 'Quick Results',
    description: 'Get your test results within 24-48 hours for most tests'
  },
  {
    icon: Award,
    title: 'Certified Lab',
    description: 'Fully accredited and certified by medical authorities'
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Stringent quality control measures for accurate results'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Experienced healthcare professionals and technicians'
  }
]

export default function ServicesPage() {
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
              Our <span className="text-blue-600 dark:text-blue-400">Services</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Comprehensive medical testing services using state-of-the-art technology 
              and experienced healthcare professionals to ensure accurate results.
            </p>
          </MotionDiv>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <MotionDiv
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
                  <benefit.icon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {benefit.description}
                </p>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16">
            {services.map((service, index) => (
              <MotionDiv
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
                id={service.id}
              >
                <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                <div className="p-8 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column - Icon and Basic Info */}
                    <div>
                      <div className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${service.color} mb-6`}>
                        <service.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {service.title}
                      </h3>
                      <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                        {service.description}
                      </p>
                      <div className="space-y-4 mb-6">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-24">
                            Price:
                          </span>
                          <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                            {service.price}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-24">
                            Duration:
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {service.duration}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-500 dark:text-gray-400 w-24">
                            Preparation:
                          </span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {service.preparation}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Details and Features */}
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        About This Service
                      </h4>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        {service.detailedDescription}
                      </p>
                      
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                        Key Features
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center space-x-2"
                          >
                            <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors">
                        Book This Service
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </MotionDiv>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-center"
          >
            <h3 className="text-3xl font-bold text-white mb-4">
              Need a Custom Test Package?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              We can create personalized testing packages based on your specific health needs and requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                Get Custom Package
              </button>
              <button className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-all">
                Download Brochure
              </button>
            </div>
          </MotionDiv>
        </div>
      </section>

      <Footer />
    </main>
  )
}
