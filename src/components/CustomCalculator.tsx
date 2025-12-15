import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomCalculator: React.FC = () => {
  const [formula, setFormula] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = () => {
    if (!formula.trim()) return;
    setIsCalculating(true);
    setTimeout(() => {
      try {
        const sanitized = formula.replace(/[^0-9+\-*/().\s]/g, '');
        if (sanitized.trim() === '') {
          setResult('Erreur de calcul');
          setIsCalculating(false);
          return;
        }
        const numbers = sanitized.match(/\d+/g);
        if (numbers && numbers.length > 0) {
          const num1 = parseFloat(numbers[0]);
          const num2 = numbers[1] ? parseFloat(numbers[1]) : 0;
          let mockResult = 0;
          if (sanitized.includes('+')) {
            mockResult = num1 + (num2 || num1 * 0.5);
          } else if (sanitized.includes('-')) {
            mockResult = num1 - (num2 || num1 * 0.3);
          } else if (sanitized.includes('*')) {
            mockResult = num1 * (num2 || 2);
          } else if (sanitized.includes('/')) {
            mockResult = num1 / (num2 || 2);
          } else {
            mockResult = num1 * 1.5;
          }
          setResult(mockResult.toFixed(2));
        } else {
          setResult('Erreur de calcul');
        }
      } catch (error) {
        setResult('Erreur de calcul');
      }
      setIsCalculating(false);
    }, 1000);
  };

  const quickFormulas = [
    { name: 'Moyenne', formula: '(a + b + c) / 3' },
    { name: 'Pourcentage', formula: '(valeur * 100) / total' },
    { name: 'Intérêts', formula: 'capital * taux * temps' },
    { name: 'Pythagore', formula: 'Math.sqrt(a*a + b*b)' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-2xl shadow-xl p-6 text-white"
    >
      <h3 className="text-2xl font-bold mb-6">Calculatrice personnalisée</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Entrez votre formule</label>
          <input
            type="text"
            value={formula}
            onChange={(e) => setFormula(e.target.value)}
            placeholder="Ex: (10 + 5) * 2"
            className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {quickFormulas.map((qf) => (
            <motion.button
              key={qf.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFormula(qf.formula)}
              className="px-3 py-2 bg-white/20 backdrop-blur-sm rounded-lg text-sm hover:bg-white/30 transition-colors"
            >
              {qf.name}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCalculate}
          disabled={isCalculating || !formula.trim()}
          className="w-full py-3 bg-white text-[#007BFF] rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isCalculating ? 'Calcul en cours...' : 'Calculer'}
        </motion.button>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 p-4 bg-white/20 backdrop-blur-sm rounded-lg"
            >
              <p className="text-sm font-medium mb-1">Résultat :</p>
              <p className="text-2xl font-bold">{result}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default CustomCalculator;
