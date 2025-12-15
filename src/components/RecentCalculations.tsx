import React from 'react';
import { motion } from 'framer-motion';

interface Calculation {
  id: number;
  name: string;
  formula: string;
  result: string;
  date: string;
  status: 'success' | 'pending' | 'error';
}

interface RecentCalculationsProps {
  calculations: Calculation[];
}

const RecentCalculations: React.FC<RecentCalculationsProps> = ({ calculations }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'success':
        return 'Réussi';
      case 'pending':
        return 'En cours';
      case 'error':
        return 'Erreur';
      default:
        return status;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-gray-800">Calculs récents</h3>
        <button className="text-sm text-[#007BFF] font-medium hover:underline">
          Voir tout
        </button>
      </div>
      <div className="space-y-4">
        {calculations.map((calc, index) => (
          <motion.div
            key={calc.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.4 + index * 0.1 }}
            whileHover={{ x: 5, backgroundColor: '#f9fafb' }}
            className="p-4 rounded-lg border border-gray-200 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 mb-1">{calc.name}</h4>
                <p className="text-sm text-gray-600 font-mono">{calc.formula}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(calc.status)}`}
              >
                {getStatusLabel(calc.status)}
              </span>
            </div>
            <div className="flex justify-between items-center mt-3">
              <span className="text-lg font-bold text-gray-800">{calc.result}</span>
              <span className="text-xs text-gray-500">{calc.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentCalculations;
