// Mock data for SEO Content Service Landing Page

export const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    company: "Mitchell's Plumbing Services",
    role: "Owner",
    rating: 5,
    text: "Within 3 months of using their content, we jumped from page 4 to the top 3 for 'emergency plumber Denver'. Our call volume increased 40%!",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "Chen's Auto Repair",
    role: "Marketing Manager",
    rating: 5,
    text: "Best investment we've made. The content is so well-researched and optimized that Google loves it. We're now ranking for 15+ high-value keywords.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
  },
  {
    id: 3,
    name: "Jennifer Rodriguez",
    company: "Sunshine Dental Care",
    role: "Practice Manager",
    rating: 5,
    text: "The quality is incredible. Clients often compliment our blog. It's professional, engaging, and actually brings us patients. Worth every penny.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer"
  },
  {
    id: 4,
    name: "David Thompson",
    company: "Thompson HVAC Solutions",
    role: "CEO",
    rating: 5,
    text: "We tried DIY content and cheap freelancers. Nothing worked until we found this service. The ROI is undeniable - 3x our organic traffic in 6 months.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
  }
];

export const pricingTiers = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Get started with SEO content',
    price: { monthly: 200, quarterly: 180 },
    popular: false,
    deliverables: '4 Basic Articles',
    wordCount: '800-1,000 words each',
    credits: 48,
    features: [
      { text: '4 SEO-optimized articles per month', included: true },
      { text: 'Basic keyword research', included: true },
      { text: '2 royalty-free images per article', included: true },
      { text: 'Google Docs delivery', included: true },
      { text: 'On-page SEO optimization', included: true },
      { text: 'Meta descriptions & titles', included: true },
      { text: 'Humanizer for natural tone', included: false },
      { text: 'Advanced research & citations', included: false },
      { text: 'Ghost CMS staging', included: false },
      { text: 'Internal linking strategy', included: false },
      { text: 'Priority support', included: false },
      { text: 'Content calendar planning', included: false }
    ]
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Dominate local search results',
    price: { monthly: 350, quarterly: 315 },
    popular: true,
    deliverables: '4 Advanced Articles',
    wordCount: '1,200-1,500 words each',
    credits: 96,
    features: [
      { text: '4 advanced SEO articles per month', included: true },
      { text: 'Deep keyword research', included: true },
      { text: '4 royalty-free images per article', included: true },
      { text: 'Ghost CMS staging environment', included: true },
      { text: 'Advanced on-page optimization', included: true },
      { text: 'Meta descriptions & titles', included: true },
      { text: 'Humanizer for natural tone', included: true },
      { text: 'Advanced research & citations', included: true },
      { text: 'Competitor analysis', included: true },
      { text: 'Internal linking suggestions', included: true },
      { text: 'Priority email support', included: true },
      { text: 'Content calendar planning', included: false }
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Authority content that converts',
    price: { monthly: 500, quarterly: 450 },
    popular: false,
    deliverables: '1 Pillar + 2 Basic Articles',
    wordCount: 'Pillar: 2,500-3,500 words',
    credits: 120,
    features: [
      { text: '1 comprehensive pillar article', included: true },
      { text: '2 supporting basic articles', included: true },
      { text: 'Extensive keyword research', included: true },
      { text: 'Unlimited images & graphics', included: true },
      { text: 'Ready-to-publish formatting', included: true },
      { text: 'Complete meta optimization', included: true },
      { text: 'Advanced humanizer', included: true },
      { text: 'Expert-level research & data', included: true },
      { text: 'Ghost CMS direct publishing', included: true },
      { text: 'Strategic internal linking', included: true },
      { text: 'Priority phone & email support', included: true },
      { text: 'Monthly content strategy call', included: true }
    ]
  }
];

export const portfolioItems = [
  {
    id: 1,
    title: "Complete Guide to Emergency Plumbing Repairs",
    niche: "Home Services",
    wordCount: 2450,
    keyword: "emergency plumber near me",
    before: {
      ranking: "#47",
      traffic: "12 visits/month"
    },
    after: {
      ranking: "#2",
      traffic: "847 visits/month"
    },
    metrics: {
      trafficIncrease: "6,958%",
      rankingImprovement: 45,
      timeframe: "4 months"
    }
  },
  {
    id: 2,
    title: "How to Choose the Right Dentist for Your Family",
    niche: "Healthcare",
    wordCount: 1850,
    keyword: "family dentist [city]",
    before: {
      ranking: "Not ranked",
      traffic: "0 visits/month"
    },
    after: {
      ranking: "#4",
      traffic: "423 visits/month"
    },
    metrics: {
      trafficIncrease: "New ranking",
      rankingImprovement: "Top 5",
      timeframe: "3 months"
    }
  },
  {
    id: 3,
    title: "HVAC Maintenance Checklist: Seasonal Guide",
    niche: "Home Services",
    wordCount: 3200,
    keyword: "HVAC maintenance tips",
    before: {
      ranking: "#23",
      traffic: "45 visits/month"
    },
    after: {
      ranking: "#1",
      traffic: "1,240 visits/month"
    },
    metrics: {
      trafficIncrease: "2,655%",
      rankingImprovement: 22,
      timeframe: "5 months"
    }
  }
];

export const howItWorksSteps = [
  {
    id: 1,
    title: "Discovery Call",
    description: "We learn about your business, target audience, and SEO goals. Share your top keywords and competitors.",
    icon: "PhoneCall"
  },
  {
    id: 2,
    title: "Strategy & Research",
    description: "Our team conducts deep keyword research, competitor analysis, and creates your content calendar.",
    icon: "Search"
  },
  {
    id: 3,
    title: "Content Creation",
    description: "Expert writers craft SEO-optimized, humanized content that ranks and converts. Delivered on schedule.",
    icon: "FileText"
  },
  {
    id: 4,
    title: "Publish & Track",
    description: "Review, publish, and watch your rankings climb. Monthly reports show your growing organic traffic.",
    icon: "TrendingUp"
  }
];

export const faqItems = [
  {
    id: 1,
    question: "How is this different from hiring a $2K/month agency?",
    answer: "Traditional agencies bundle expensive overhead, account managers, and bloated teams into their pricing. We focus exclusively on what matters: high-quality, SEO-optimized content. You get the same (or better) content quality at a fraction of the cost because we've streamlined our process and eliminated unnecessary overhead."
  },
  {
    id: 2,
    question: "What if I'm not satisfied with the content?",
    answer: "We offer a 14-day money-back guarantee on your first month. If you're not completely satisfied with the quality, we'll refund your payment in full. We also provide one round of revisions per article to ensure it meets your expectations."
  },
  {
    id: 3,
    question: "How long until I see results?",
    answer: "Most clients see noticeable ranking improvements within 2-3 months. SEO is a long-term strategy, but our optimized content typically starts gaining traction faster than industry averages. Expect steady growth with compounding benefits over 6-12 months."
  },
  {
    id: 4,
    question: "Can I upgrade or downgrade my plan?",
    answer: "Absolutely! You can change your plan at any time. Upgrades take effect immediately, and downgrades apply at your next billing cycle. We're flexible because we want this to work for your business long-term."
  },
  {
    id: 5,
    question: "Do you write for my specific industry?",
    answer: "Yes! We've created content for 50+ industries including home services, healthcare, legal, finance, real estate, and more. Our writers research your niche thoroughly and can match your brand voice. We can provide industry-specific samples during your discovery call."
  },
  {
    id: 6,
    question: "What's included in the keyword research?",
    answer: "We analyze search volume, competition, user intent, and your current rankings. You'll receive a prioritized list of target keywords with traffic potential estimates. For Growth and Premium plans, we also include competitor gap analysis to find untapped opportunities."
  },
  {
    id: 7,
    question: "How do credits work?",
    answer: "Each plan includes a monthly credit allocation (Starter: 48, Growth: 96, Premium: 120). Different article types consume different credit amounts based on length and complexity. Unused credits don't roll over, but you can purchase additional credits at $60 per article add-on."
  },
  {
    id: 8,
    question: "Do you handle the publishing?",
    answer: "For Growth plans, we provide staging in Ghost CMS for your review. Premium plans include direct publishing to your CMS (WordPress, Ghost, Webflow, etc.) with full formatting. Starter plans receive Google Docs that you can copy-paste into your site."
  },
  {
    id: 9,
    question: "Is there a contract or can I cancel anytime?",
    answer: "No long-term contracts required. All plans are month-to-month (or quarterly with discount). You can cancel anytime with 7 days notice. We earn your business every month through results, not locked-in contracts."
  },
  {
    id: 10,
    question: "What makes your content 'humanized'?",
    answer: "Our content avoids robotic AI patterns. We use natural language, varied sentence structures, personal anecdotes, and conversational tone. The content passes AI detection tools and reads like it was written by an industry expert, not a machine."
  }
];

export const addOns = [
  { name: 'Extra Article', price: 60, description: 'Additional 800-1,000 word article' },
  { name: 'Rush Delivery', price: 50, description: '48-hour turnaround' },
  { name: 'Keyword Research Package', price: 100, description: '50+ keywords with competition analysis' },
  { name: 'Content Refresh', price: 80, description: 'Update existing article with new SEO data' }
];