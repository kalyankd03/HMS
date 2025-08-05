const User = require('../models/User');
const db = require('../config/database');

async function testSetup() {
  try {
    console.log('🧪 Testing HMS setup...\n');

    // Test database connection
    console.log('1. Testing database connection...');
    const result = await db.query('SELECT NOW() as current_time');
    console.log('✅ Database connected:', result.rows[0].current_time);

    // Test user creation
    console.log('\n2. Testing user creation...');
    const testUser = await User.create({
      email: 'test@hms.com',
      password: 'testpassword123',
      first_name: 'Test',
      last_name: 'User',
      role: 'admin'
    });
    console.log('✅ User created:', testUser);

    // Test user retrieval
    console.log('\n3. Testing user retrieval...');
    const foundUser = await User.findByEmail('test@hms.com');
    console.log('✅ User found:', {
      id: foundUser.id,
      email: foundUser.email,
      first_name: foundUser.first_name,
      last_name: foundUser.last_name,
      role: foundUser.role
    });

    // Test password verification
    console.log('\n4. Testing password verification...');
    const isValidPassword = await User.verifyPassword(foundUser, 'testpassword123');
    console.log('✅ Password verification:', isValidPassword);

    // Clean up test user
    console.log('\n5. Cleaning up test data...');
    await db.query('DELETE FROM users WHERE email = $1', ['test@hms.com']);
    console.log('✅ Test user deleted');

    console.log('\n🎉 All tests passed! HMS is ready to use.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  } finally {
    await db.pool.end();
  }
}

// Run test if this file is executed directly
if (require.main === module) {
  testSetup();
}

module.exports = testSetup; 