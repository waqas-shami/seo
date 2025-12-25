#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for SEO Landing Page
Tests all backend endpoints with various scenarios
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from environment
BACKEND_URL = "https://content-service-ui.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.results = {
            "total_tests": 0,
            "passed": 0,
            "failed": 0,
            "errors": []
        }
        
    def log_result(self, test_name, success, message="", response_data=None):
        """Log test result"""
        self.results["total_tests"] += 1
        if success:
            self.results["passed"] += 1
            print(f"✅ {test_name}: {message}")
        else:
            self.results["failed"] += 1
            self.results["errors"].append(f"{test_name}: {message}")
            print(f"❌ {test_name}: {message}")
            if response_data:
                print(f"   Response: {response_data}")
    
    def test_health_check(self):
        """Test GET /api/ - Health check endpoint"""
        print("\n🔍 Testing Health Check Endpoint...")
        try:
            response = requests.get(f"{BACKEND_URL}/", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "status" in data:
                    self.log_result("Health Check", True, f"API is active: {data['message']}")
                    return True
                else:
                    self.log_result("Health Check", False, "Missing required fields in response", data)
            else:
                self.log_result("Health Check", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Health Check", False, f"Connection error: {str(e)}")
        
        return False
    
    def test_contact_form_valid(self):
        """Test POST /api/contact with valid data"""
        print("\n🔍 Testing Contact Form - Valid Data...")
        
        contact_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "phone": "+1-555-0123",
            "message": "I'm interested in your SEO content services for my plumbing business. Please contact me to discuss pricing and packages."
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/contact", json=contact_data, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "contact_id" in data:
                    self.log_result("Contact Form Valid", True, f"Contact created successfully with ID: {data['contact_id']}")
                    return True
                else:
                    self.log_result("Contact Form Valid", False, "Invalid response structure", data)
            else:
                self.log_result("Contact Form Valid", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Contact Form Valid", False, f"Request error: {str(e)}")
        
        return False
    
    def test_contact_form_validation(self):
        """Test POST /api/contact with invalid data"""
        print("\n🔍 Testing Contact Form - Validation...")
        
        # Test invalid email
        invalid_email_data = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "This should fail due to invalid email"
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/contact", json=invalid_email_data, timeout=10)
            
            if response.status_code == 422:  # Validation error expected
                self.log_result("Contact Form Email Validation", True, "Email validation working correctly")
            else:
                self.log_result("Contact Form Email Validation", False, f"Expected 422, got {response.status_code}")
                
        except Exception as e:
            self.log_result("Contact Form Email Validation", False, f"Request error: {str(e)}")
        
        # Test missing required fields
        missing_fields_data = {
            "name": "Test User"
            # Missing email and message
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/contact", json=missing_fields_data, timeout=10)
            
            if response.status_code == 422:  # Validation error expected
                self.log_result("Contact Form Required Fields", True, "Required field validation working correctly")
            else:
                self.log_result("Contact Form Required Fields", False, f"Expected 422, got {response.status_code}")
                
        except Exception as e:
            self.log_result("Contact Form Required Fields", False, f"Request error: {str(e)}")
    
    def test_leads_endpoint(self):
        """Test POST /api/leads endpoint"""
        print("\n🔍 Testing Lead Capture Endpoint...")
        
        lead_data = {
            "email": "sarah.johnson@example.com",
            "source": "pricing_section"
        }
        
        try:
            # First submission
            response = requests.post(f"{BACKEND_URL}/leads", json=lead_data, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log_result("Lead Capture First", True, f"Lead captured: {data['message']}")
                    
                    # Test duplicate email handling
                    response2 = requests.post(f"{BACKEND_URL}/leads", json=lead_data, timeout=10)
                    if response2.status_code == 200:
                        data2 = response2.json()
                        if "already on our list" in data2.get("message", "").lower():
                            self.log_result("Lead Capture Duplicate", True, "Duplicate email handling working correctly")
                        else:
                            self.log_result("Lead Capture Duplicate", False, "Duplicate email not handled properly", data2)
                    else:
                        self.log_result("Lead Capture Duplicate", False, f"Status code: {response2.status_code}")
                else:
                    self.log_result("Lead Capture First", False, "Success flag not set", data)
            else:
                self.log_result("Lead Capture First", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Lead Capture", False, f"Request error: {str(e)}")
    
    def test_testimonials_endpoint(self):
        """Test GET /api/testimonials endpoint"""
        print("\n🔍 Testing Testimonials Endpoint...")
        
        try:
            # Test without limit parameter
            response = requests.get(f"{BACKEND_URL}/testimonials", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check data structure
                        testimonial = data[0]
                        required_fields = ["id", "name", "company", "role", "rating", "text", "image", "active"]
                        
                        if all(field in testimonial for field in required_fields):
                            self.log_result("Testimonials Structure", True, f"Retrieved {len(data)} testimonials with correct structure")
                            
                            # Test with limit parameter
                            response_limited = requests.get(f"{BACKEND_URL}/testimonials?limit=2", timeout=10)
                            if response_limited.status_code == 200:
                                limited_data = response_limited.json()
                                if len(limited_data) <= 2:
                                    self.log_result("Testimonials Limit", True, f"Limit parameter working: {len(limited_data)} items")
                                else:
                                    self.log_result("Testimonials Limit", False, f"Limit not respected: got {len(limited_data)} items")
                            else:
                                self.log_result("Testimonials Limit", False, f"Status code: {response_limited.status_code}")
                        else:
                            missing_fields = [f for f in required_fields if f not in testimonial]
                            self.log_result("Testimonials Structure", False, f"Missing fields: {missing_fields}", testimonial)
                    else:
                        self.log_result("Testimonials Data", False, "No testimonials returned - database may not be seeded")
                else:
                    self.log_result("Testimonials Format", False, "Response is not a list", data)
            else:
                self.log_result("Testimonials Endpoint", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Testimonials Endpoint", False, f"Request error: {str(e)}")
    
    def test_portfolio_endpoint(self):
        """Test GET /api/portfolio endpoint"""
        print("\n🔍 Testing Portfolio Endpoint...")
        
        try:
            # Test without limit parameter
            response = requests.get(f"{BACKEND_URL}/portfolio", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    if len(data) > 0:
                        # Check data structure
                        portfolio_item = data[0]
                        required_fields = ["id", "title", "niche", "wordCount", "keyword", "before", "after", "metrics", "active"]
                        
                        if all(field in portfolio_item for field in required_fields):
                            # Check nested structure
                            before_after_fields = ["ranking", "traffic"]
                            metrics_fields = ["trafficIncrease", "rankingImprovement", "timeframe"]
                            
                            before_valid = all(field in portfolio_item["before"] for field in before_after_fields)
                            after_valid = all(field in portfolio_item["after"] for field in before_after_fields)
                            metrics_valid = all(field in portfolio_item["metrics"] for field in metrics_fields)
                            
                            if before_valid and after_valid and metrics_valid:
                                self.log_result("Portfolio Structure", True, f"Retrieved {len(data)} portfolio items with correct structure")
                                
                                # Test with limit parameter
                                response_limited = requests.get(f"{BACKEND_URL}/portfolio?limit=1", timeout=10)
                                if response_limited.status_code == 200:
                                    limited_data = response_limited.json()
                                    if len(limited_data) <= 1:
                                        self.log_result("Portfolio Limit", True, f"Limit parameter working: {len(limited_data)} items")
                                    else:
                                        self.log_result("Portfolio Limit", False, f"Limit not respected: got {len(limited_data)} items")
                                else:
                                    self.log_result("Portfolio Limit", False, f"Status code: {response_limited.status_code}")
                            else:
                                self.log_result("Portfolio Structure", False, "Invalid nested structure in before/after/metrics")
                        else:
                            missing_fields = [f for f in required_fields if f not in portfolio_item]
                            self.log_result("Portfolio Structure", False, f"Missing fields: {missing_fields}", portfolio_item)
                    else:
                        self.log_result("Portfolio Data", False, "No portfolio items returned - database may not be seeded")
                else:
                    self.log_result("Portfolio Format", False, "Response is not a list", data)
            else:
                self.log_result("Portfolio Endpoint", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Portfolio Endpoint", False, f"Request error: {str(e)}")
    
    def test_seed_data_endpoint(self):
        """Test POST /api/seed-data endpoint"""
        print("\n🔍 Testing Seed Data Endpoint...")
        
        try:
            response = requests.post(f"{BACKEND_URL}/seed-data", timeout=15)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success"):
                    self.log_result("Seed Data", True, f"Database seeded successfully: {data['message']}")
                    return True
                else:
                    self.log_result("Seed Data", False, "Success flag not set", data)
            else:
                self.log_result("Seed Data", False, f"Status code: {response.status_code}", response.text)
                
        except Exception as e:
            self.log_result("Seed Data", False, f"Request error: {str(e)}")
        
        return False
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Testing...")
        print(f"Backend URL: {BACKEND_URL}")
        print("=" * 60)
        
        # Test health check first
        if not self.test_health_check():
            print("\n❌ Health check failed - backend may not be running")
            return False
        
        # Seed data first to ensure we have test data
        self.test_seed_data_endpoint()
        
        # Test all endpoints
        self.test_contact_form_valid()
        self.test_contact_form_validation()
        self.test_leads_endpoint()
        self.test_testimonials_endpoint()
        self.test_portfolio_endpoint()
        
        # Print summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"Total Tests: {self.results['total_tests']}")
        print(f"Passed: {self.results['passed']}")
        print(f"Failed: {self.results['failed']}")
        
        if self.results['failed'] > 0:
            print("\n❌ FAILED TESTS:")
            for error in self.results['errors']:
                print(f"  - {error}")
        
        success_rate = (self.results['passed'] / self.results['total_tests']) * 100 if self.results['total_tests'] > 0 else 0
        print(f"\nSuccess Rate: {success_rate:.1f}%")
        
        return self.results['failed'] == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed!")
        sys.exit(0)
    else:
        print("\n💥 Some tests failed!")
        sys.exit(1)