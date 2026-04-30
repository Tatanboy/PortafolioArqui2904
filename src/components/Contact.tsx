import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

const Contact = () => {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t.contact.title}
        </motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-semibold text-white mb-6">{t.contact.title}</h3>
            <p className="text-gray-300 mb-8">
              {t.contact.description}
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="text-purple-400 mr-4" size={24} />
                <span className="text-gray-300">{t.contact.email}</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-purple-400 mr-4" size={24} />
                <span className="text-gray-300">{t.contact.phone}</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-purple-400 mr-4" size={24} />
                <span className="text-gray-300">{t.contact.location}</span>
              </div>
            </div>
          </motion.div>
          <motion.form
            className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4">
              <label className="block text-white mb-2">{t.contact.name}</label>
              <input
                type="text"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder={t.contact.name}
              />
            </div>
            <div className="mb-4">
              <label className="block text-white mb-2">{t.contact.emailLabel}</label>
              <input
                type="email"
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder="your@email.com"
              />
            </div>
            <div className="mb-4">
              <label className="block text-white mb-2">{t.contact.message}</label>
              <textarea
                rows={4}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                placeholder={t.contact.placeholder}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center"
            >
              <Send size={20} className="mr-2" />
              {t.contact.send}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact