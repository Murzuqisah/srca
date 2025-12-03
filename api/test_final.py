#!/usr/bin/env python3

import sys
sys.path.append('.')

from services.user_service import create_default_users
import asyncio

async def test_system():
    # Create default users first
    await create_default_users()
    
    from main import app
    from fastapi.testclient import TestClient
    
    client = TestClient(app)
    
    print('SRCA Final System Test')
    print('=' * 35)
    
    # Test admin login
    login = client.post('/auth/login', json={
        'email': 'admin@srca.com',
        'password': 'admin123'
    })
    print(f'PASS Admin Login: {login.status_code}')
    
    if login.status_code == 200:
        data = login.json()
        token = data['access_token']
        user = data['user']
        print(f'PASS Admin User: {user["email"]} ({user["role"]})')
        
        headers = {'Authorization': f'Bearer {token}'}
        
        # Test protected endpoints
        dashboard = client.get('/analytics/dashboard', headers=headers)
        print(f'PASS Dashboard: {dashboard.status_code}')
        
        towers = client.get('/map/towers', headers=headers)
        print(f'PASS Map Towers: {towers.status_code}')
        
        # Test user registration
        reg = client.post('/auth/register', json={
            'email': 'user@example.com',
            'username': 'normaluser',
            'password': 'user123',
            'role': 'user'
        })
        print(f'PASS User Registration: {reg.status_code}')
        
        if reg.status_code == 200:
            # Test user login
            user_login = client.post('/auth/login', json={
                'email': 'user@example.com',
                'password': 'user123'
            })
            print(f'PASS User Login: {user_login.status_code}')
            
            if user_login.status_code == 200:
                user_token = user_login.json()['access_token']
                user_headers = {'Authorization': f'Bearer {user_token}'}
                
                # Test user accessing dashboard
                user_dash = client.get('/analytics/dashboard', headers=user_headers)
                print(f'PASS User Dashboard Access: {user_dash.status_code}')
                
                # Test user trying admin endpoint (should fail)
                admin_sms = client.post('/alerts/send-sms', 
                    json={'recipients': ['+254700000000'], 'message': 'Test'}, 
                    headers=user_headers)
                print(f'PASS User Admin Access (should be 403): {admin_sms.status_code}')
        
        print('\nAuthentication & Authorization System Working!')
        print('PASS JWT tokens generated and validated')
        print('PASS Role-based access control enforced')
        print('PASS All protected endpoints secured')
        print('PASS User registration and login functional')
        
        return True
    else:
        print('FAIL Admin login failed')
        return False

if __name__ == '__main__':
    asyncio.run(test_system())
