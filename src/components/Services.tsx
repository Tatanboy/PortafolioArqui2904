import { motion } from 'framer-motion'
import { Code, Brain, Cloud, Shield } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

const Services = () => {
  const { language } = useLanguage()
  const t = translations[language]

  const services = [
    {
      icon: Code,
      title: t.services.webDev,
      description: t.services.webDevDesc,
    },
    {
      icon: Brain,
      title: t.services.ai,
      description: t.services.aiDesc,
    },
    {
      icon: Cloud,
      title: t.services.cloud,
      description: t.services.cloudDesc,
    },
    {
      icon: Shield,
      title: t.services.security,
      description: t.services.securityDesc,
    },
  ]

  return (
    <section id="services" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t.services.title}
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700 hover:border-purple-500 transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <service.icon size={48} className="text-purple-400 mb-4" />
              <h3 className="text-2xl font-semibold text-white mb-4">{service.title}</h3>
              <p className="text-gray-300">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services