import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import RecentCalculations from '../components/RecentCalculations';
import CustomCalculator from '../components/CustomCalculator';

const Dashboard: React.FC = () => {
  const stats = [
    {
      title: 'Calculs effectués',
      value: '1,247',
      change: '+12%',
      icon: '📊',
      gradient: 'bg-gradient-to-br from-[#007BFF] to-[#40E0D0]',
    },
    {
      title: 'Formules créées',
      value: '89',
      change: '+8%',
      icon: '⚡',
      gradient: 'bg-gradient-to-br from-[#7B1FA2] to-[#007BFF]',
    },
    {
      title: 'Exports réalisés',
      value: '342',
      change: '+23%',
      icon: '📥',
      gradient: 'bg-gradient-to-br from-[#40E0D0] to-[#007BFF]',
    },
    {
      title: 'Temps économisé',
      value: '24h',
      change: '+15%',
      icon: '⏱️',
      gradient: 'bg-gradient-to-br from-[#007BFF] to-[#7B1FA2]',
    },
  ];

  const chartData = [
    { label: 'Lundi', value: 45, color: 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0]' },
    { label: 'Mardi', value: 78, color: 'bg-gradient-to-r from-[#7B1FA2] to-[#007BFF]' },
    { label: 'Mercredi', value: 52, color: 'bg-gradient-to-r from-[#40E0D0] to-[#007BFF]' },
    { label: 'Jeudi', value: 91, color: 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]' },
    { label: 'Vendredi', value: 67, color: 'bg-gradient-to-r from-[#7B1FA2] to-[#40E0D0]' },
    { label: 'Samedi', value: 34, color: 'bg-gradient-to-r from-[#40E0D0] to-[#7B1FA2]' },
    { label: 'Dimanche', value: 23, color: 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0]' },
  ];

  const usageData = [
    { label: 'Calculs simples', value: 65, color: 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0]' },
    { label: 'Formules complexes', value: 85, color: 'bg-gradient-to-r from-[#7B1FA2] to-[#007BFF]' },
    { label: 'Exports PDF', value: 45, color: 'bg-gradient-to-r from-[#40E0D0] to-[#007BFF]' },
    { label: 'Exports Excel', value: 70, color: 'bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]' },
  ];

  const recentCalculations = [
    {
      id: 1,
      name: 'Calcul financier',
      formula: '(1000 * 1.05) ^ 5',
      result: '1,276.28',
      date: 'Il y a 2h',
      status: 'success' as const,
    },
    {
      id: 2,
      name: 'Moyenne pondérée',
      formula: '(a*0.3 + b*0.4 + c*0.3)',
      result: '87.5',
      date: 'Il y a 5h',
      status: 'success' as const,
    },
    {
      id: 3,
      name: 'Analyse statistique',
      formula: 'stdDev([10, 20, 30, 40])',
      result: 'En cours...',
      date: 'Il y a 1h',
      status: 'pending' as const,
    },
    {
      id: 4,
      name: 'Calcul géométrique',
      formula: 'π * r² * h',
      result: '942.48',
      date: 'Hier',
      status: 'success' as const,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <Header />
      
      <main className="pt-20">
        <section id="dashboard" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] bg-clip-text text-transparent">
              Tableau de bord
            </h1>
            <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mx-auto">
              Gérez vos calculs, visualisez vos statistiques et créez des formules personnalisées
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <StatCard key={stat.title} {...stat} delay={index * 0.1} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <ChartCard
              title="Activité hebdomadaire"
              data={chartData}
              delay={0.4}
            />
            <ChartCard
              title="Répartition des utilisations"
              data={usageData}
              delay={0.5}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <RecentCalculations calculations={recentCalculations} />
            </div>
            <div>
              <CustomCalculator />
            </div>
          </div>
        </section>

        <section id="export" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Exportation des résultats
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#007BFF] transition-all cursor-pointer group"
              >
                <div className="text-4xl mb-4">📄</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-[#007BFF] transition-colors">
                  Export PDF
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Exportez vos calculs et résultats au format PDF pour un partage professionnel
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white rounded-lg font-medium"
                >
                  Exporter en PDF
                </motion.button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-[#7B1FA2] transition-all cursor-pointer group"
              >
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2 group-hover:text-[#7B1FA2] transition-colors">
                  Export Excel
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  Téléchargez vos données au format Excel pour une analyse approfondie
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-gradient-to-r from-[#7B1FA2] to-[#007BFF] text-white rounded-lg font-medium"
                >
                  Exporter en Excel
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
