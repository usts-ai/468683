import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  gradient: string;
  delay?: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, subtitle, icon: Icon, gradient, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        rotateX: 5,
        rotateY: 5
      }}
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} p-6 rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm group cursor-pointer`}
    >
      <motion.div
        className="absolute inset-0 bg-white/10"
        initial={{ scale: 0, rotate: 45 }}
        whileHover={{ scale: 1.5, rotate: 0 }}
        transition={{ duration: 0.6 }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="p-3 bg-white/20 rounded-xl backdrop-blur-sm"
          >
            <Icon className="h-6 w-6 text-white" />
          </motion.div>
          
          <motion.div
            className="text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.3 }}
          >
            <motion.div
              className="text-2xl lg:text-3xl font-bold text-white mb-1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ 
                delay: delay + 0.4,
                type: "spring",
                stiffness: 200
              }}
            >
              {value}
            </motion.div>
            {subtitle && (
              <motion.div
                className="text-white/80 text-sm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + 0.5 }}
              >
                {subtitle}
              </motion.div>
            )}
          </motion.div>
        </div>

        <motion.h3
          className="text-white font-medium text-lg mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.2 }}
        >
          {title}
        </motion.h3>

        <motion.div
          className="h-1 bg-white/30 rounded-full overflow-hidden"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: delay + 0.6, duration: 0.8 }}
        >
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: 0 }}
            animate={{ width: '75%' }}
            transition={{ delay: delay + 0.8, duration: 1 }}
          />
        </motion.div>
      </div>

      <motion.div
        className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150"
        transition={{ duration: 0.6 }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12 group-hover:scale-150"
        transition={{ duration: 0.6, delay: 0.2 }}
      />
    </motion.div>
  );
};

export default StatsCard;
