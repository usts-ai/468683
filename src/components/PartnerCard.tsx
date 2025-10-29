import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Award, Eye } from 'lucide-react';

interface PartnerData {
  id: number;
  name: string;
  logo: string;
  students: number;
  courses: number;
  completion: number;
  revenue: string;
  status: 'active' | 'inactive' | 'pending';
}

interface PartnerCardProps {
  partner: PartnerData;
  index: number;
}

const PartnerCard: React.FC<PartnerCardProps> = ({ partner, index }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-red-100 text-red-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -20 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        rotateY: 5,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
      }}
      className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden group hover:border-blue-200 transition-all duration-300"
    >
      <div className="relative h-32 bg-gradient-to-br from-blue-400 via-sky-300 to-green-400 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-black/10"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute top-4 right-4">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(partner.status)}`}
          >
            {getStatusText(partner.status)}
          </motion.span>
        </div>
        
        <motion.div
          className="absolute bottom-4 left-4 bg-white p-3 rounded-xl shadow-lg"
          whileHover={{ rotate: 5, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <img 
            src={partner.logo} 
            alt={partner.name}
            className="w-12 h-12 object-cover rounded-lg"
          />
        </motion.div>

        <motion.div
          className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150"
          transition={{ duration: 0.6 }}
        />
      </div>

      <div className="p-6">
        <motion.h3
          className="text-xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.2 }}
        >
          {partner.name}
        </motion.h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.4 }}
          >
            <div className="flex items-center justify-center mb-2">
              <Users className="h-5 w-5 text-blue-500 mr-1" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{partner.students}</div>
            <div className="text-sm text-gray-500">Stagiaires</div>
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.5 }}
          >
            <div className="flex items-center justify-center mb-2">
              <Award className="h-5 w-5 text-green-500 mr-1" />
            </div>
            <div className="text-2xl font-bold text-gray-800">{partner.courses}</div>
            <div className="text-sm text-gray-500">Cours</div>
          </motion.div>
        </div>

        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.6 }}
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">Taux de réussite</span>
            <span className="text-sm font-bold text-green-600">{partner.completion}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${partner.completion}%` }}
              transition={{ delay: index * 0.1 + 0.8, duration: 1 }}
            />
          </div>
        </motion.div>

        <motion.div
          className="flex justify-between items-center pt-4 border-t border-gray-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.7 }}
        >
          <div className="flex items-center space-x-1">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            <span className="text-lg font-bold text-gray-800">{partner.revenue}</span>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-lg hover:from-blue-600 hover:to-green-600 transition-all duration-300 shadow-lg"
          >
            <Eye className="h-4 w-4" />
            <span className="text-sm font-medium">Voir détails</span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PartnerCard;
