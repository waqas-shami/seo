import React, { useState } from 'react';
import { Check, X, Crown } from 'lucide-react';
import { pricingTiers } from '../mockData';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <section id="pricing" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            No hidden fees. No surprise charges. Just high-quality content at honest prices.
          </p>

          {/* Agency Comparison */}
          <div className="inline-flex items-center gap-4 mb-8 px-6 py-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
            <span className="text-slate-600 dark:text-slate-400 line-through text-lg">
              Agency Price: $2,000/month
            </span>
            <span className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              →
            </span>
            <span className="text-teal-600 dark:text-teal-400 font-bold text-xl">
              Save 75-90%
            </span>
          </div>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-slate-700 shadow-md text-slate-900 dark:text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`px-6 py-2 rounded-md transition-all ${
                billingCycle === 'quarterly'
                  ? 'bg-white dark:bg-slate-700 shadow-md text-slate-900 dark:text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Quarterly
              <span className="ml-2 text-xs bg-teal-600 text-white px-2 py-1 rounded-full">
                Save 10%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier, index) => (
            <Card
              key={tier.id}
              className={`relative bg-white dark:bg-slate-800 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                tier.popular
                  ? 'border-teal-500 shadow-xl scale-105'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-2 bg-teal-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    <Crown className="h-4 w-4" />
                    Most Popular
                  </div>
                </div>
              )}

              <CardHeader className="text-center pt-8 pb-4">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {tier.name}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                  {tier.tagline}
                </p>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-slate-900 dark:text-white">
                    ${tier.price[billingCycle]}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">/month</span>
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  {tier.deliverables}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                  {tier.wordCount}
                </div>
              </CardHeader>

              <CardContent className="px-6 pb-8">
                <Button
                  className={`w-full mb-6 py-6 text-lg rounded-lg transition-all ${
                    tier.popular
                      ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg'
                      : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white'
                  }`}
                >
                  Get Started
                </Button>

                <div className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="h-5 w-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-5 w-5 text-slate-300 dark:text-slate-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm ${
                          feature.included
                            ? 'text-slate-700 dark:text-slate-300'
                            : 'text-slate-400 dark:text-slate-600'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add-ons Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Need More? Check Out Our Add-Ons
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">$60</div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Extra Article</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">800-1,000 words</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">$50</div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Rush Delivery</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">48-hour turnaround</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">$100</div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Keyword Research</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">50+ keywords analyzed</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">$80</div>
              <div className="font-semibold text-slate-900 dark:text-white mb-1">Content Refresh</div>
              <div className="text-sm text-slate-600 dark:text-slate-400">Update existing article</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;