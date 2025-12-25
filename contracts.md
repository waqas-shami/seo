# API Contracts - SEO Content Service Landing Page

## Overview
This document outlines the backend API contracts and integration plan for the SEO landing page.

## Mock Data Location
- **File**: `/app/frontend/src/mockData.js`
- **Contains**: testimonials, pricingTiers, portfolioItems, howItWorksSteps, faqItems, addOns

## Backend Implementation Requirements

### 1. Database Models

#### Contact Model
```python
{
  "id": str (UUID),
  "name": str (required),
  "email": str (required, validated),
  "phone": str (optional),
  "message": str (required),
  "created_at": datetime,
  "status": str (default: "new") # new, contacted, converted
}
```

#### Lead Model (for newsletter/updates)
```python
{
  "id": str (UUID),
  "email": str (required, unique, validated),
  "source": str, # pricing_page, hero_cta, etc.
  "created_at": datetime
}
```

#### Testimonial Model
```python
{
  "id": int,
  "name": str,
  "company": str,
  "role": str,
  "rating": int (1-5),
  "text": str,
  "image": str (URL),
  "active": bool (default: true),
  "created_at": datetime
}
```

#### PortfolioItem Model
```python
{
  "id": int,
  "title": str,
  "niche": str,
  "wordCount": int,
  "keyword": str,
  "before": {
    "ranking": str,
    "traffic": str
  },
  "after": {
    "ranking": str,
    "traffic": str
  },
  "metrics": {
    "trafficIncrease": str,
    "rankingImprovement": int or str,
    "timeframe": str
  },
  "active": bool (default: true),
  "created_at": datetime
}
```

### 2. API Endpoints

#### POST /api/contact
- **Purpose**: Submit contact form
- **Request Body**: { name, email, phone, message }
- **Response**: { success: bool, message: str, contact_id: str }
- **Validation**: Email format, required fields
- **Action**: Store in database

#### POST /api/leads
- **Purpose**: Capture email leads
- **Request Body**: { email, source }
- **Response**: { success: bool, message: str }
- **Validation**: Email format, unique constraint
- **Action**: Store in database

#### GET /api/testimonials
- **Purpose**: Fetch active testimonials
- **Query Params**: limit (default: 10)
- **Response**: [ { testimonial objects } ]
- **Filter**: active = true

#### GET /api/portfolio
- **Purpose**: Fetch portfolio items
- **Query Params**: limit (default: 10)
- **Response**: [ { portfolio objects } ]
- **Filter**: active = true

#### GET /api/faqs
- **Purpose**: Fetch FAQ items (currently static from mockData)
- **Response**: [ { faq objects } ]

### 3. Frontend Integration Plan

#### Remove Mock Data
1. Remove import of mockData in components
2. Create API service file `/app/frontend/src/services/api.js`
3. Replace mock data with API calls using axios

#### API Service Structure
```javascript
// /app/frontend/src/services/api.js
const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const submitContact = async (data) => { ... }
export const submitLead = async (data) => { ... }
export const getTestimonials = async () => { ... }
export const getPortfolio = async () => { ... }
```

#### Components to Update
1. **Footer.jsx**: Connect contact form to POST /api/contact
2. **SocialProof.jsx**: Fetch testimonials from GET /api/testimonials
3. **Portfolio.jsx**: Fetch portfolio from GET /api/portfolio
4. **PricingSection.jsx**: Add lead capture on "Get Started" click

### 4. Stripe Payment Integration (Future)
- Add payment button with Stripe Checkout URL
- Store pricing tier selection
- Redirect to Stripe hosted checkout page

### 5. Calendly Integration
- Mock Calendly link for discovery calls
- Button opens Calendly widget/popup
- URL: https://calendly.com/waqasshami (mock for now)

## Implementation Order
1. ✅ Create MongoDB models
2. ✅ Implement POST /api/contact endpoint
3. ✅ Implement POST /api/leads endpoint
4. ✅ Implement GET /api/testimonials endpoint
5. ✅ Implement GET /api/portfolio endpoint
6. ✅ Create frontend API service
7. ✅ Integrate contact form
8. ✅ Integrate testimonials fetch
9. ✅ Integrate portfolio fetch
10. ✅ Test all endpoints
