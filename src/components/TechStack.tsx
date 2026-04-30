import { motion } from 'framer-motion'
import { Code, Cpu, Cloud, Shield, Database, GitBranch } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../i18n/translations'

const TechStack = () => {
  const { language } = useLanguage()
  const t = translations[language]

  const techStack = [
    { icon: Code, name: 'React' },
    { icon: Cpu, name: 'AI/ML' },
    { icon: Cloud, name: 'AWS' },
    { icon: Shield, name: 'Security' },
    { icon: Database, name: 'Databases' },
    { icon: GitBranch, name: 'Version Control' },
  ]

  return (
    <section id="tech" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {t.techStack.title}
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-8">
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
            >
              <tech.icon size={64} className="text-purple-400 mb-2" />
              <span className="text-white text-lg">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TechStack