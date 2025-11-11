const { Client } = require('pg');
require('dotenv').config();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function testConnection() {
  try {
    await client.connect();
    console.log('Connected to the database successfully!');
    await client.end();
  } catch (err) {
    console.error('Error connecting to the database:', err);
  }
}

testConnection();
