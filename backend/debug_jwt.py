#!/usr/bin/env python3
"""
Debug script to test JWT token creation and verification
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.auth import create_access_token, verify_token
from app.config import get_settings
from app.schemas import TokenData
from datetime import timedelta

def test_jwt():
    """Test JWT token creation and verification"""
    settings = get_settings()
    
    print("🔐 Testing JWT Token Creation and Verification")
    print("=" * 50)
    
    # Test data
    user_email = "test@example.com"
    
    # Create token
    print(f"Creating token for user: {user_email}")
    token_data = {"sub": user_email}
    expires_delta = timedelta(minutes=30)
    
    try:
        token = create_access_token(data=token_data, expires_delta=expires_delta)
        print(f"✅ Token created successfully")
        print(f"Token: {token[:50]}...")
        
        # Verify token
        print(f"\nVerifying token...")
        
        class MockException(Exception):
            pass
        
        mock_exception = MockException("Test exception")
        
        try:
            verified_data = verify_token(token, mock_exception)
            print(f"✅ Token verified successfully")
            print(f"Extracted email: {verified_data.user_email}")
            
            if verified_data.user_email == user_email:
                print("✅ Email matches!")
                return True
            else:
                print(f"❌ Email mismatch: expected {user_email}, got {verified_data.user_email}")
                return False
                
        except Exception as e:
            print(f"❌ Token verification failed: {e}")
            return False
            
    except Exception as e:
        print(f"❌ Token creation failed: {e}")
        return False

if __name__ == "__main__":
    print("JWT Debug Script")
    print("Settings:")
    settings = get_settings()
    print(f"  Algorithm: {settings.algorithm}")
    print(f"  Secret key length: {len(settings.secret_key)} chars")
    print(f"  Token expire minutes: {settings.access_token_expire_minutes}")
    print()
    
    success = test_jwt()
    
    if success:
        print("\n✅ JWT system is working correctly!")
    else:
        print("\n❌ JWT system has issues!")
        sys.exit(1)
