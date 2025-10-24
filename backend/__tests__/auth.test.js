const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pfm_test';

beforeAll(async () => {
  await mongoose.connect(MONGO_URI);
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
});

describe('Auth', () => {
  it('registers and logs in a user', async () => {
    const reg = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Test', email: 't@example.com', password: 'pass1234' })
      .expect(201);
    expect(reg.body.token).toBeTruthy();

    const login = await request(app)
      .post('/api/auth/login')
      .send({ email: 't@example.com', password: 'pass1234' })
      .expect(200);
    expect(login.body.token).toBeTruthy();
  });
});
