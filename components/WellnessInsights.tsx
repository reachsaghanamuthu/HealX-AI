
import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Zap, Moon, Heart, Coffee, Sun } from 'lucide-react';

const WellnessInsights: React.FC = () => {
  const insights = [
    {
      icon: <Droplets className="w-6 h-6 text-blue-500" />,
      title: "Hydration Goal",
      description: "Remember to drink enough water today. Aim for at least 8 glasses.",
      color: "bg-blue-50 dark:bg-blue-900/20",
      borderColor: "border-blue-100 dark:border-blue-800"
    },
    {
      icon: <Zap className="w-6 h-6 text-amber-500" />,
      title: "Daily Activity",
      description: "Try to get at least 30 minutes of exercise. A brisk walk counts!",
      color: "bg-amber-50 dark:bg-amber-900/20",
      borderColor: "border-amber-100 dark:border-amber-800"
    },
    {
      icon: <Moon className="w-6 h-6 text-indigo-500" />,
      title: "Sleep Hygiene",
      description: "Maintain consistent sleep patterns. Aim for 7-9 hours of quality rest.",
      color: "bg-indigo-50 dark:bg-indigo-900/20",
      borderColor: "border-indigo-100 dark:border-indigo-800"
    },
    {
      icon: <Heart className="w-6 h-6 text-rose-500" />,
      title: "Mindfulness",
      description: "Take 5 minutes for deep breathing to reduce stress levels.",
      color: "bg-rose-50 dark:bg-rose-900/20",
      borderColor: "border-rose-100 dark:border-rose-800"
    },
    {
      icon: <Coffee className="w-6 h-6 text-orange-500" />,
      title: "Caffeine Intake",
      description: "Limit caffeine after 2 PM to ensure better sleep quality tonight.",
      color: "bg-orange-50 dark:bg-orange-900/20",
      borderColor: "border-orange-100 dark:border-orange-800"
    },
    {
      icon: <Sun className="w-6 h-6 text-yellow-500" />,
      title: "Vitamin D",
      description: "Spend 15 minutes outdoors today for your natural Vitamin D boost.",
      color: "bg-yellow-50 dark:bg-yellow-900/20",
      borderColor: "border-yellow-100 dark:border-yellow-800"
    }
  ];

  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-poppins font-bold text-slate-800 dark:text-white mb-4">
          Wellness <span className="text-medical-primary">Insights</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-lg">
          Personalized wellness reminders and health tips to keep you at your best.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className={`${insight.color} ${insight.borderColor} border p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all cursor-default`}
          >
            <div className="mb-4 p-3 bg-white dark:bg-slate-800 rounded-2xl inline-block shadow-sm">
              {insight.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">{insight.title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {insight.description}
            </p>
            
            <motion.div 
              animate={{ 
                scale: [1, 1.05, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mt-6 h-1 w-12 bg-medical-primary/30 rounded-full"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WellnessInsights;
