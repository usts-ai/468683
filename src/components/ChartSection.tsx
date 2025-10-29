import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const monthlyData = [
  { name: 'Jan', partenaires: 12, stagiaires: 450, revenus: 28500 },
  { name: 'Fév', partenaires: 15, stagiaires: 520, revenus: 32400 },
  { name: 'Mar', partenaires: 18, stagiaires: 680, revenus: 41200 },
  { name: 'Avr', partenaires: 22, stagiaires: 750, revenus: 48600 },
  { name: 'Mai', partenaires: 28, stagiaires: 890, revenus: 56300 },
  { name: 'Juin', partenaires: 35, stagiaires: 1120, revenus: 67800 }
];

const completionData = [
  { name: 'Formation JavaScript', value: 85 },
  { name: 'Formation React', value: 92 },
  { name: 'Formation Python', value: 78 },
  { name: 'Formation WordPress', value: 95 },
  { name: 'Formation Design', value: 88 }
];

const COLORS = ['#87CEEB', '#66BB6A', '#FFD700', '#FF6B6B', '#A78BFA'];

const ChartSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
      >
        <motion.h3
          className="text-xl font-bold text-gray-800 mb-6 flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="w-4 h-4 bg-gradient-to-r from-blue-400 to-green-400 rounded-full mr-3"></div>
          Évolution des Partenaires
        </motion.h3>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="h-64"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="partenaires" 
                stroke="url(#gradient1)" 
                strokeWidth={3}
                dot={{ fill: '#66BB6A', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#66BB6A', strokeWidth: 2 }}
              />
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#87CEEB" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#66BB6A" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
      >
        <motion.h3
          className="text-xl font-bold text-gray-800 mb-6 flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full mr-3"></div>
          Revenus Mensuels
        </motion.h3>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="h-64"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
                formatter={(value) => [`${value}€`, 'Revenus']}
              />
              <Bar 
                dataKey="revenus" 
                fill="url(#gradient2)"
                radius={[6, 6, 0, 0]}
              />
              <defs>
                <linearGradient id="gradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#66BB6A" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#FFD700" stopOpacity={0.7}/>
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 lg:col-span-2"
      >
        <motion.h3
          className="text-xl font-bold text-gray-800 mb-6 flex items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mr-3"></div>
          Taux de Réussite par Formation
        </motion.h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="h-64"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={completionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {completionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                  }}
                  formatter={(value) => [`${value}%`, 'Taux de réussite']}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="space-y-4">
            {completionData.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300"
              >
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="font-medium text-gray-700">{item.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <motion.div
                      className="h-2 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value}%` }}
                      transition={{ duration: 1, delay: 1 + index * 0.1 }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-800">{item.value}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ChartSection;
