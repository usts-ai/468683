import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Mail, Phone, MapPin, Globe, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  const footerLinks = [
    {
      title: 'Plateforme',
      links: ['Fonctionnalités', 'Partenaires', 'Formations', 'Support']
    },
    {
      title: 'Solutions',
      links: ['Entreprises', 'Organismes', 'Universités', 'Centres de formation']
    },
    {
      title: 'Ressources',
      links: ['Documentation', 'API', 'Guides', 'Blog']
    },
    {
      title: 'Légal',
      links: ['Conditions', 'Confidentialité', 'Cookies', 'Mentions légales']
    }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 100, 0],
            y: [0, 50, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-br from-sky-400 to-green-400 p-3 rounded-xl shadow-lg">
                  <h2 className="text-xl font-bold text-white">LearnDash Pro</h2>
                </div>
              </div>
              <p className="text-gray-300 text-lg leading-relaxed">
                La solution marque blanche révolutionnaire pour transformer votre plateforme e-learning en écosystème multi-partenaires performant.
              </p>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-3"
            >
              {[
                { icon: Mail, text: 'contact@allokom.com' },
                { icon: Phone, text: '+33 1 23 45 67 89' },
                { icon: MapPin, text: 'Paris, France' },
                { icon: Globe, text: 'www.allokom.com' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3 text-gray-300 hover:text-white transition-colors duration-300 cursor-pointer"
                  whileHover={{ x: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <item.icon className="h-5 w-5 text-sky-400" />
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + sectionIndex * 0.1 }}
              className="lg:col-span-1"
            >
              <h3 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <motion.li key={link}>
                    <motion.a
                      href="#"
                      className="text-gray-300 hover:text-sky-400 transition-colors duration-300 relative group"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {link}
                      <motion.div
                        className="absolute -bottom-1 left-0 w-0 h-0.5 bg-sky-400 group-hover:w-full"
                        transition={{ duration: 0.3 }}
                      />
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-700"
        >
          <div className="flex items-center space-x-6 mb-4 sm:mb-0">
            <span className="text-gray-300">Suivez-nous :</span>
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                className="p-3 bg-white/10 rounded-full hover:bg-sky-500/20 transition-all duration-300 group"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300 }}
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5 text-gray-300 group-hover:text-sky-400 transition-colors duration-300" />
              </motion.a>
            ))}
          </div>

          <motion.div
            className="flex items-center space-x-2 text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span>Créé avec</span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Heart className="h-5 w-5 text-red-400 fill-current" />
            </motion.div>
            <span>par l'équipe Allokom</span>
          </motion.div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center pt-6 border-t border-gray-700 mt-6"
        >
          <p className="text-gray-400">
            © {new Date().getFullYear()} Allokom - LearnDash Pro. Tous droits réservés.
          </p>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-1/4 left-10 w-4 h-4 bg-sky-400/30 rounded-full"
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.3, 0.8, 0.3]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 right-20 w-3 h-3 bg-green-400/40 rounded-full"
        animate={{ 
          y: [0, -15, 0],
          opacity: [0.4, 0.9, 0.4]
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-yellow-400/50 rounded-full"
        animate={{ 
          y: [0, -10, 0],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />
    </motion.footer>
  );
};

export default Footer;
