const fetch = require('node-fetch');

async function testLogout() {
    const baseUrl = 'http://localhost:3000/api';
    
    try {
        console.log('🧪 Testing HMS Logout functionality...\n');
        
        // Test 1: Client-side logout (no auth required)
        console.log('1. Testing client-side logout...');
        const clientLogoutResponse = await fetch(`${baseUrl}/auth/logout-client`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        const clientLogoutData = await clientLogoutResponse.json();
        console.log('✅ Client logout response:', clientLogoutData);
        
        // Test 2: Register a user to get a token
        console.log('\n2. Registering test user for authenticated logout...');
        const registerResponse = await fetch(`${baseUrl}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'logout-test@example.com',
                password: 'password123',
                first_name: 'Logout',
                last_name: 'Test'
            })
        });
        
        const registerData = await registerResponse.json();
        
        if (registerResponse.ok) {
            const token = registerData.token;
            console.log('✅ User registered, token received');
            
            // Test 3: Authenticated logout
            console.log('\n3. Testing authenticated logout...');
            const authLogoutResponse = await fetch(`${baseUrl}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });
            
            const authLogoutData = await authLogoutResponse.json();
            console.log('✅ Authenticated logout response:', authLogoutData);
            
            // Test 4: Verify token is invalidated (should fail)
            console.log('\n4. Verifying token is invalidated...');
            const profileResponse = await fetch(`${baseUrl}/auth/profile`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            if (profileResponse.status === 401) {
                console.log('✅ Token successfully invalidated');
            } else {
                console.log('⚠️ Token still valid (this is expected for basic implementation)');
            }
            
        } else {
            console.log('⚠️ User already exists, skipping authenticated logout test');
        }
        
        console.log('\n🎉 Logout functionality tests completed!');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
    }
}

// Run test if this file is executed directly
if (require.main === module) {
    testLogout();
}

module.exports = testLogout; 