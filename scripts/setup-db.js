const fs = require('fs');
const path = require('path');
const db = require('../config/database');

async function setupDatabase() {
  try {
    console.log('🔧 Setting up database...');
    
    // Read the schema file
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');
    
    // Execute the schema
    await db.query(schema);
    
    console.log('✅ Database setup completed successfully!');
    
    // Test the connection
    const result = await db.query('SELECT NOW() as current_time');
    console.log('📅 Database connection test:', result.rows[0].current_time);
    
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    process.exit(1);
  } finally {
    await db.pool.end();
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase; 