
import React from 'react';
import { motion } from 'motion/react';
import { Heart, Activity, ShieldCheck, CheckCircle2 } from 'lucide-react';

const HealthOverview: React.FC = () => {
  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative mb-12"
      >
        {/* Animated background rings */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0 bg-medical-primary rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute inset-0 bg-emerald-400 rounded-full blur-3xl"
        />

        <div className="relative bg-white dark:bg-slate-800 p-12 rounded-full shadow-2xl border-4 border-emerald-50 dark:border-emerald-900/20">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Heart className="w-32 h-32 text-emerald-500 fill-emerald-500/10" />
          </motion.div>
          
          <motion.div 
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-4 border-dashed border-emerald-500/20 rounded-full"
          />
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
          <h2 className="text-3xl font-poppins font-bold text-slate-800 dark:text-white">
            Your health status looks <span className="text-emerald-500">great so far.</span>
          </h2>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-lg max-w-xl mx-auto mb-12">
          All your vital indicators are within the normal range. Keep up the healthy habits!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          {[
            { label: 'Wellness Score', value: '94%', icon: <ShieldCheck className="w-5 h-5" />, color: 'text-emerald-500' },
            { label: 'Activity Level', value: 'Active', icon: <Activity className="w-5 h-5" />, color: 'text-blue-500' },
            { label: 'Health Status', value: 'Optimal', icon: <Heart className="w-5 h-5" />, color: 'text-rose-500' }
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + (idx * 0.1) }}
              className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center"
            >
              <div className={`${stat.color} mb-2`}>{stat.icon}</div>
              <span className="text-slate-400 dark:text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">{stat.label}</span>
              <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{stat.value}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HealthOverview;
