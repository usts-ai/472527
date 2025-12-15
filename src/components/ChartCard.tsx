import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  label: string;
  value: number;
  color: string;
}

interface ChartCardProps {
  title: string;
  data: ChartData[];
  delay?: number;
}

const ChartCard: React.FC<ChartCardProps> = ({ title, data, delay = 0 }) => {
  const [animated, setAnimated] = useState(false);
  const maxValue = Math.max(...data.map((d) => d.value));

  useEffect(() => {
    setAnimated(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl shadow-lg p-6"
    >
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.label} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">{item.label}</span>
              <span className="text-sm font-bold text-gray-800">{item.value}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: animated ? `${(item.value / maxValue) * 100}%` : 0 }}
                transition={{ duration: 1, delay: delay + index * 0.1, ease: 'easeOut' }}
                className={`h-full rounded-full ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ChartCard;
