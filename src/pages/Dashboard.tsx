import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Building2, GraduationCap, TrendingUp, Award, Calendar, Filter, Download, Plus } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import PartnerCard from '../components/PartnerCard';
import ChartSection from '../components/ChartSection';

const Dashboard: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const stats = [
    {
      title: 'Partenaires Actifs',
      value: '35',
      subtitle: '+12% ce mois',
      icon: Building2,
      gradient: 'from-sky-400 to-blue-600',
      delay: 0.1
    },
    {
      title: 'Stagiaires Inscrits',
      value: '1,248',
      subtitle: '+24% ce mois',
      icon: Users,
      gradient: 'from-green-400 to-teal-600',
      delay: 0.2
    },
    {
      title: 'Formations Actives',
      value: '87',
      subtitle: '+8 nouvelles',
      icon: GraduationCap,
      gradient: 'from-yellow-400 to-orange-600',
      delay: 0.3
    },
    {
      title: 'Revenus Mensuels',
      value: '67,800€',
      subtitle: '+18% ce mois',
      icon: TrendingUp,
      gradient: 'from-purple-400 to-pink-600',
      delay: 0.4
    }
  ];

  const partnersData = [
    {
      id: 1,
      name: 'Institut Formation Pro',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
      students: 145,
      courses: 12,
      completion: 92,
      revenue: '15,400€',
      status: 'active' as const
    },
    {
      id: 2,
      name: 'École Numérique Paris',
      logo: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=100&h=100&fit=crop&crop=center',
      students: 98,
      courses: 8,
      completion: 88,
      revenue: '12,200€',
      status: 'active' as const
    },
    {
      id: 3,
      name: 'Campus Digital Lyon',
      logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center',
      students: 203,
      courses: 15,
      completion: 95,
      revenue: '18,900€',
      status: 'active' as const
    },
    {
      id: 4,
      name: 'Formation Tech Bordeaux',
      logo: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=100&h=100&fit=crop&crop=center',
      students: 67,
      courses: 6,
      completion: 78,
      revenue: '8,500€',
      status: 'pending' as const
    },
    {
      id: 5,
      name: 'Académie Innovation',
      logo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=center',
      students: 124,
      courses: 10,
      completion: 90,
      revenue: '14,700€',
      status: 'active' as const
    },
    {
      id: 6,
      name: 'Centre Learning Marseille',
      logo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center',
      students: 89,
      courses: 7,
      completion: 85,
      revenue: '11,100€',
      status: 'inactive' as const
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'new_partner',
      message: 'Nouveau partenaire "Formation Tech Bordeaux" ajouté',
      time: 'Il y a 2 heures',
      avatar: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=40&h=40&fit=crop&crop=center'
    },
    {
      id: 2,
      type: 'completion',
      message: '15 nouveaux certificats délivrés',
      time: 'Il y a 4 heures',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=center'
    },
    {
      id: 3,
      type: 'revenue',
      message: 'Objectif mensuel de revenus atteint à 118%',
      time: 'Il y a 6 heures',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=center'
    }
  ];

  const filters = [
    { key: 'all', label: 'Tous les partenaires' },
    { key: 'active', label: 'Actifs' },
    { key: 'pending', label: 'En attente' },
    { key: 'inactive', label: 'Inactifs' }
  ];

  const filteredPartners = selectedFilter === 'all' 
    ? partnersData 
    : partnersData.filter(partner => partner.status === selectedFilter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-green-50">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-sky-500 to-green-500 text-white"
      >
        <div className="absolute inset-0">
          <motion.div
            className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 100, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl"
            animate={{ 
              scale: [1.2, 1, 1.2],
              x: [0, -50, 0],
              y: [0, -30, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.h1
                className="text-4xl lg:text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Tableau de Bord
                <motion.span
                  className="block text-yellow-300"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  Multi-Partenaires
                </motion.span>
              </motion.h1>
              <motion.p
                className="text-xl text-white/90 leading-relaxed mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                Gérez votre écosystème de formation avec une vue d'ensemble complète de tous vos partenaires et leurs performances en temps réel.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Plus className="h-5 w-5" />
                  <span>Ajouter un partenaire</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center space-x-2 border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
                >
                  <Download className="h-5 w-5" />
                  <span>Exporter les données</span>
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="hidden lg:block"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&h=400&fit=crop&crop=center"
                alt="Dashboard Analytics"
                className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                whileHover={{ scale: 1.05, rotateY: 10 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <StatsCard key={stat.title} {...stat} delay={stat.delay} />
          ))}
        </motion.div>

        {/* Charts Section */}
        <ChartSection />

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-4 md:mb-0"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              Partenaires
            </motion.h2>
            
            <motion.div
              className="flex items-center space-x-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Filter className="h-5 w-5 text-gray-500" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border border-gray-300 rounded-xl px-4 py-2 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {filters.map((filter) => (
                  <option key={filter.key} value={filter.key}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPartners.map((partner, index) => (
              <PartnerCard key={partner.id} partner={partner} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800 flex items-center">
              <Calendar className="h-6 w-6 text-blue-500 mr-3" />
              Activités Récentes
            </h3>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Voir tout
            </motion.button>
          </div>

          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300"
              >
                <motion.img
                  src={activity.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="flex-1">
                  <p className="text-gray-800 font-medium">{activity.message}</p>
                  <p className="text-gray-500 text-sm">{activity.time}</p>
                </div>
                <Award className="h-5 w-5 text-yellow-500" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
