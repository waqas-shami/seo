from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime
from models import (
    Contact, ContactCreate,
    Lead, LeadCreate,
    Testimonial, Portfolio
)
from typing import List, Optional

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "SEO Content Service API", "status": "active"}

# Contact Form Endpoint
@api_router.post("/contact")
async def create_contact(contact_data: ContactCreate):
    try:
        contact = Contact(**contact_data.dict())
        result = await db.contacts.insert_one(contact.dict())
        
        logger.info(f"New contact submitted: {contact.email}")
        
        return {
            "success": True,
            "message": "Thank you! We'll get back to you within 24 hours.",
            "contact_id": contact.id
        }
    except Exception as e:
        logger.error(f"Error creating contact: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

# Lead Capture Endpoint
@api_router.post("/leads")
async def create_lead(lead_data: LeadCreate):
    try:
        # Check if email already exists
        existing_lead = await db.leads.find_one({"email": lead_data.email})
        if existing_lead:
            return {
                "success": True,
                "message": "You're already on our list!"
            }
        
        lead = Lead(**lead_data.dict())
        result = await db.leads.insert_one(lead.dict())
        
        logger.info(f"New lead captured: {lead.email} from {lead.source}")
        
        return {
            "success": True,
            "message": "Thanks for your interest!"
        }
    except Exception as e:
        logger.error(f"Error creating lead: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to capture lead")

# Get Testimonials
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials(limit: Optional[int] = 10):
    try:
        testimonials = await db.testimonials.find({"active": True}).limit(limit).to_list(length=limit)
        return [Testimonial(**t) for t in testimonials]
    except Exception as e:
        logger.error(f"Error fetching testimonials: {str(e)}")
        return []

# Get Portfolio Items
@api_router.get("/portfolio", response_model=List[Portfolio])
async def get_portfolio(limit: Optional[int] = 10):
    try:
        portfolio_items = await db.portfolio.find({"active": True}).limit(limit).to_list(length=limit)
        return [Portfolio(**item) for item in portfolio_items]
    except Exception as e:
        logger.error(f"Error fetching portfolio: {str(e)}")
        return []

# Seed database with initial data
@api_router.post("/seed-data")
async def seed_data():
    try:
        # Seed testimonials
        testimonials_data = [
            {
                "id": 1,
                "name": "Sarah Mitchell",
                "company": "Mitchell's Plumbing Services",
                "role": "Owner",
                "rating": 5,
                "text": "Within 3 months of using their content, we jumped from page 4 to the top 3 for 'emergency plumber Denver'. Our call volume increased 40%!",
                "image": "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
                "active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": 2,
                "name": "Michael Chen",
                "company": "Chen's Auto Repair",
                "role": "Marketing Manager",
                "rating": 5,
                "text": "Best investment we've made. The content is so well-researched and optimized that Google loves it. We're now ranking for 15+ high-value keywords.",
                "image": "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
                "active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": 3,
                "name": "Jennifer Rodriguez",
                "company": "Sunshine Dental Care",
                "role": "Practice Manager",
                "rating": 5,
                "text": "The quality is incredible. Clients often compliment our blog. It's professional, engaging, and actually brings us patients. Worth every penny.",
                "image": "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
                "active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": 4,
                "name": "David Thompson",
                "company": "Thompson HVAC Solutions",
                "role": "CEO",
                "rating": 5,
                "text": "We tried DIY content and cheap freelancers. Nothing worked until we found this service. The ROI is undeniable - 3x our organic traffic in 6 months.",
                "image": "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
                "active": True,
                "created_at": datetime.utcnow()
            }
        ]
        
        # Clear existing testimonials
        await db.testimonials.delete_many({})
        await db.testimonials.insert_many(testimonials_data)
        
        # Seed portfolio items
        portfolio_data = [
            {
                "id": 1,
                "title": "Complete Guide to Emergency Plumbing Repairs",
                "niche": "Home Services",
                "wordCount": 2450,
                "keyword": "emergency plumber near me",
                "before": {
                    "ranking": "#47",
                    "traffic": "12 visits/month"
                },
                "after": {
                    "ranking": "#2",
                    "traffic": "847 visits/month"
                },
                "metrics": {
                    "trafficIncrease": "6,958%",
                    "rankingImprovement": 45,
                    "timeframe": "4 months"
                },
                "active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": 2,
                "title": "How to Choose the Right Dentist for Your Family",
                "niche": "Healthcare",
                "wordCount": 1850,
                "keyword": "family dentist [city]",
                "before": {
                    "ranking": "Not ranked",
                    "traffic": "0 visits/month"
                },
                "after": {
                    "ranking": "#4",
                    "traffic": "423 visits/month"
                },
                "metrics": {
                    "trafficIncrease": "New ranking",
                    "rankingImprovement": "Top 5",
                    "timeframe": "3 months"
                },
                "active": True,
                "created_at": datetime.utcnow()
            },
            {
                "id": 3,
                "title": "HVAC Maintenance Checklist: Seasonal Guide",
                "niche": "Home Services",
                "wordCount": 3200,
                "keyword": "HVAC maintenance tips",
                "before": {
                    "ranking": "#23",
                    "traffic": "45 visits/month"
                },
                "after": {
                    "ranking": "#1",
                    "traffic": "1,240 visits/month"
                },
                "metrics": {
                    "trafficIncrease": "2,655%",
                    "rankingImprovement": 22,
                    "timeframe": "5 months"
                },
                "active": True,
                "created_at": datetime.utcnow()
            }
        ]
        
        # Clear existing portfolio
        await db.portfolio.delete_many({})
        await db.portfolio.insert_many(portfolio_data)
        
        logger.info("Database seeded successfully")
        return {
            "success": True,
            "message": "Database seeded with testimonials and portfolio items"
        }
    except Exception as e:
        logger.error(f"Error seeding database: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to seed database")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()