const request = require('supertest');
const app = require('../app');

describe('Task Tracker API', () => {
  test('GET /api/tasks returns task list', async () => {
    const response = await request(app).get('/api/tasks');

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/tasks creates a task', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test Task' });

    expect(response.statusCode).toBe(201);
    expect(response.body.title).toBe('Test Task');
  });
});