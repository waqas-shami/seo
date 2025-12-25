import React from 'react';
import { PhoneCall, Search, FileText, TrendingUp } from 'lucide-react';
import { howItWorksSteps } from '../mockData';
import { Card, CardContent } from './ui/card';

const iconComponents = {
  PhoneCall,
  Search,
  FileText,
  TrendingUp
};

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            From strategy to ranking in four simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Lines - Desktop Only */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1">
            <div className="max-w-6xl mx-auto px-32">
              <div className="h-full bg-gradient-to-r from-teal-200 via-cyan-200 to-amber-200 dark:from-teal-800 dark:via-cyan-800 dark:to-amber-800 rounded-full"></div>
            </div>
          </div>

          {howItWorksSteps.map((step, index) => {
            const IconComponent = iconComponents[step.icon];
            return (
              <Card
                key={step.id}
                className="relative bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardContent className="p-8 text-center">
                  {/* Step Number */}
                  <div className="relative inline-block mb-6">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-bold z-10">
                      {step.id}
                    </div>
                    <div className="w-20 h-20 bg-gradient-to-br from-teal-100 to-cyan-100 dark:from-teal-900/30 dark:to-cyan-900/30 rounded-2xl flex items-center justify-center">
                      <IconComponent className="h-10 w-10 text-teal-600 dark:text-teal-400" />
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Ready to Get Started?
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;