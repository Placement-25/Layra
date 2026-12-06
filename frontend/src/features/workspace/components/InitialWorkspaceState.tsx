import React from 'react';
import { motion } from 'framer-motion';
import {
  FileSearch,
  GitCompare,
  Lightbulb,
  Compass,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface InitialWorkspaceStateProps {
  onSelectPrompt: (promptText: string) => void;
}

export const InitialWorkspaceState: React.FC<InitialWorkspaceStateProps> = ({
  onSelectPrompt,
}) => {
  const suggestedPrompts = [
    {
      title: 'Analyze a Document',
      description: 'Extract deep semantic structures, thermal thresholds, or compliance requirements.',
      icon: FileSearch,
      prompt: 'Analyze the indexed battery degradation report and highlight the failure modes at high operating temperatures.',
    },
    {
      title: 'Compare Multiple Sources',
      description: 'Synthesize cross-corpus evidence, identifying discrepancies and common assertions.',
      icon: GitCompare,
      prompt: 'Compare the regulatory risk exposures in our legal filings against Q3 disclosures.',
    },
    {
      title: 'Extract Key Insights',
      description: 'Distill dense datasets and technical papers into actionable executive takeaways.',
      icon: Lightbulb,
      prompt: 'Extract all quantitative metrics, percentages, and financial ratios from recent uploads.',
    },
    {
      title: 'Explore a Research Topic',
      description: 'Formulate hypotheses and inspect knowledge graph trajectories autonomously.',
      icon: Compass,
      prompt: 'Explore the trade-offs between ceramic oxide and sulfide electrolytes in high-energy density cells.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:p-6 max-w-3xl mx-auto w-full text-center">
      {/* Futuristic Visual Graphic with subtle orbital geometry */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-5 sm:mb-6"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-2 rounded-3xl border border-layra-primary/20 border-dashed pointer-events-none"
        />
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-layra-surface border border-layra-border flex items-center justify-center relative z-10 shadow-glow-primary">
          <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-layra-primary animate-pulse-glow" />
        </div>
        <div className="absolute inset-0 bg-layra-primary/20 rounded-2xl blur-xl pointer-events-none" />
      </motion.div>

      {/* Primary Brand Vision Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.08 }}
        className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2"
      >
        Think beyond information.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.14 }}
        className="text-xs sm:text-base text-layra-muted max-w-md mx-auto mb-7 sm:mb-10 leading-relaxed"
      >
        Explore your knowledge. Connect ideas. Discover insights.
      </motion.p>

      {/* Suggested Prompt Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5 w-full text-left">
        {suggestedPrompts.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.button
              type="button"
              key={card.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.18 + index * 0.05 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectPrompt(card.prompt)}
              className="p-3.5 sm:p-4 rounded-xl bg-layra-surface/70 border border-layra-border hover:bg-layra-elevated hover:border-layra-border-light transition-colors duration-200 group text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="p-1.5 rounded-lg bg-layra-elevated border border-layra-border flex-shrink-0">
                      <Icon className="w-4 h-4 text-layra-primary" />
                    </div>
                    <span className="text-sm font-semibold text-layra-text group-hover:text-white transition-colors truncate">
                      {card.title}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-layra-muted group-hover:text-layra-primary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </div>
                <p className="text-xs text-layra-muted leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
