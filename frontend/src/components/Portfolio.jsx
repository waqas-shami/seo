import React, { useState, useEffect } from 'react';
import { TrendingUp, Calendar, ArrowUpRight } from 'lucide-react';
import { portfolioItems as mockPortfolioItems } from '../mockData';
import { getPortfolio } from '../services/api';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Portfolio = () => {
  const [portfolioItems, setPortfolioItems] = useState(mockPortfolioItems);

  useEffect(() => {
    const fetchPortfolio = async () => {
      const data = await getPortfolio();
      if (data && data.length > 0) {
        setPortfolioItems(data);
      }
    };
    fetchPortfolio();
  }, []);

  return (
    <section id="portfolio" className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Real Results, Real Rankings
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            See how our content transformed our clients' search visibility
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <Card
              key={item.id}
              className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-0">
                {/* Header with Gradient */}
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                  <div className="relative z-10">
                    <Badge className="bg-white/20 text-white border-white/30 mb-3">
                      {item.niche}
                    </Badge>
                    <h3 className="text-xl font-bold mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm">
                      <span>{item.wordCount} words</span>
                      <span>•</span>
                      <span className="font-mono">{item.keyword}</span>
                    </div>
                  </div>
                </div>

                {/* Metrics Content */}
                <div className="p-6">
                  {/* Before/After Comparison */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                      <div className="text-xs text-red-600 dark:text-red-400 font-semibold mb-1">
                        BEFORE
                      </div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                        {item.before.ranking}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {item.before.traffic}
                      </div>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="text-xs text-green-600 dark:text-green-400 font-semibold mb-1">
                        AFTER
                      </div>
                      <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                        {item.after.ranking}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {item.after.traffic}
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Traffic Increase
                        </span>
                      </div>
                      <span className="font-bold text-teal-600 dark:text-teal-400">
                        {item.metrics.trafficIncrease}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <ArrowUpRight className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Ranking Jump
                        </span>
                      </div>
                      <span className="font-bold text-teal-600 dark:text-teal-400">
                        {typeof item.metrics.rankingImprovement === 'number'
                          ? `+${item.metrics.rankingImprovement} spots`
                          : item.metrics.rankingImprovement}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        <span className="text-sm text-slate-600 dark:text-slate-400">
                          Timeframe
                        </span>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {item.metrics.timeframe}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              Ready for Similar Results?
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-md">
              Join 47+ businesses already ranking higher with our content
            </p>
            <button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              View Pricing Plans
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;