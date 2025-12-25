from pydantic import BaseModel, EmailStr, Field
from typing import Optional, Dict, Any
from datetime import datetime
import uuid

# Contact Form Model
class ContactCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    phone: Optional[str] = Field(None, max_length=20)
    message: str = Field(..., min_length=10, max_length=1000)

class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    status: str = "new"
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Lead Model
class LeadCreate(BaseModel):
    email: EmailStr
    source: Optional[str] = "website"

class Lead(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    source: str = "website"
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Testimonial Model
class TestimonialBase(BaseModel):
    name: str
    company: str
    role: str
    rating: int = Field(..., ge=1, le=5)
    text: str
    image: str

class Testimonial(TestimonialBase):
    id: int
    active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Portfolio Model
class PortfolioMetrics(BaseModel):
    trafficIncrease: str
    rankingImprovement: Any  # Can be int or str
    timeframe: str

class PortfolioBeforeAfter(BaseModel):
    ranking: str
    traffic: str

class PortfolioBase(BaseModel):
    title: str
    niche: str
    wordCount: int
    keyword: str
    before: PortfolioBeforeAfter
    after: PortfolioBeforeAfter
    metrics: PortfolioMetrics

class Portfolio(PortfolioBase):
    id: int
    active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

# FAQ Model
class FAQ(BaseModel):
    id: int
    question: str
    answer: str