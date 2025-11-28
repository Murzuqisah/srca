#!/usr/bin/env python3
"""
SRCA Setup Verification Script
Verifies that both backend and frontend are properly configured
"""

import os
import sys
import json
import subprocess
from pathlib import Path

def check_file_exists(filepath, description):
    """Check if a file exists"""
    if os.path.exists(filepath):
        print(f"✅ {description}: {filepath}")
        return True
    else:
        print(f"❌ {description}: {filepath} (MISSING)")
        return False

def check_api_structure():
    """Check API structure"""
    print("\n🔍 Checking API Structure...")
    
    api_files = [
        ("api/main.py", "Main API entry point"),
        ("api/routes/auth.py", "Authentication routes"),
        ("api/routes/analytics.py", "Analytics routes"),
        ("api/routes/map.py", "Map routes"),
        ("api/routes/connectivity.py", "Connectivity routes"),
        ("api/routes/ussd.py", "USSD routes"),
        ("api/routes/alerts.py", "Alerts routes"),
        ("api/test_endpoints.py", "Endpoint test script"),
    ]
    
    all_exist = True
    for filepath, description in api_files:
        if not check_file_exists(filepath, description):
            all_exist = False
    
    return all_exist

def check_frontend_structure():
    """Check frontend structure"""
    print("\n🔍 Checking Frontend Structure...")
    
    frontend_files = [
        ("web/src/app/page.tsx", "Landing page"),
        ("web/src/app/auth/login/page.tsx", "Login page"),
        ("web/src/app/dashboard/page.tsx", "Main dashboard"),
        ("web/src/app/dashboard/admin/page.tsx", "Admin dashboard"),
        ("web/src/lib/api-client.ts", "API client"),
        ("web/src/components/connectivity-map.tsx", "Connectivity map"),
        ("web/src/components/ui/loading-spinner.tsx", "Loading spinner"),
    ]
    
    all_exist = True
    for filepath, description in frontend_files:
        if not check_file_exists(filepath, description):
            all_exist = False
    
    return all_exist

def check_config_files():
    """Check configuration files"""
    print("\n🔍 Checking Configuration Files...")
    
    config_files = [
        (".env.example", "Environment variables template"),
        ("api/requirements.txt", "Python dependencies"),
        ("web/package.json", "Node.js dependencies"),
        ("start.sh", "Startup script"),
    ]
    
    all_exist = True
    for filepath, description in config_files:
        if not check_file_exists(filepath, description):
            all_exist = False
    
    return all_exist

def check_documentation():
    """Check documentation files"""
    print("\n🔍 Checking Documentation...")
    
    doc_files = [
        ("README.md", "Main documentation"),
        ("SECURITY_FIXES.md", "Security fixes documentation"),
        ("API_ROUTES.md", "API routes mapping"),
        ("FRONTEND_ROUTES.md", "Frontend routes documentation"),
    ]
    
    all_exist = True
    for filepath, description in doc_files:
        if not check_file_exists(filepath, description):
            all_exist = False
    
    return all_exist

def test_python_imports():
    """Test critical Python imports"""
    print("\n🔍 Testing Python Imports...")
    
    try:
        # Test FastAPI imports
        import fastapi
        print("✅ FastAPI available")
        
        # Test if main app can be imported
        sys.path.append('api')
        from main import app
        print("✅ Main app imports successfully")
        
        return True
    except ImportError as e:
        print(f"❌ Import error: {e}")
        return False

def main():
    """Main verification function"""
    print("🚀 SRCA Setup Verification")
    print("=" * 50)
    
    # Change to project directory
    project_root = Path(__file__).parent
    os.chdir(project_root)
    
    checks = [
        ("API Structure", check_api_structure),
        ("Frontend Structure", check_frontend_structure),
        ("Configuration Files", check_config_files),
        ("Documentation", check_documentation),
        ("Python Imports", test_python_imports),
    ]
    
    results = []
    for name, check_func in checks:
        try:
            result = check_func()
            results.append((name, result))
        except Exception as e:
            print(f"❌ Error checking {name}: {e}")
            results.append((name, False))
    
    print("\n" + "=" * 50)
    print("📊 Verification Results:")
    
    passed = 0
    for name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status} {name}")
        if result:
            passed += 1
    
    print("=" * 50)
    print(f"🎯 Overall: {passed}/{len(results)} checks passed")
    
    if passed == len(results):
        print("🎉 All checks passed! SRCA is ready to run.")
        print("\n🚀 To start the application:")
        print("   ./start.sh")
    else:
        print("⚠️  Some checks failed. Please review the issues above.")
        return 1
    
    return 0

if __name__ == "__main__":
    sys.exit(main())
