const request = require('supertest');
const express = require('express');
const router = require('../routes/empresa');
const pool = require('../db');

// Mock de la BD.
jest.mock('../db', () => ({
    getConnection: jest.fn()
}));

const app = express();
app.use(express.json());
app.use('/api/empresa', router);

describe('API Empresa Endpoints', () => {
    let mockConn;

    beforeEach(() => {
        mockConn = {
            query: jest.fn(),
            release: jest.fn(),
        };
        pool.getConnection.mockResolvedValue(mockConn);
    });

    afterEach(() => {
        jest.clearAllMocks();
    });

    test('GET /api/empresa deberia de devolver todas las empresas', async () => {
        // Mock de una empresa.
        const mockData = [{ id: 1, nombre: 'Alc Tech Science' }];
        mockConn.query.mockResolvedValue(mockData);

        const res = await request(app).get('/api/empresa');

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual(mockData);
        expect(mockConn.release).toHaveBeenCalled();
    });

    test('GET /id/turnos debe calcular los turnos correctamente', async () => {
        // Mock de una reserva.
        mockConn.query
            .mockResolvedValueOnce([{ tiempo_cita: 30 }])
            .mockResolvedValueOnce([{ hora: '09:30' }]);

        const res = await request(app).get('/api/empresa/1/turnos?fecha=2026-01-12');

        expect(res.statusCode).toBe(200);
        // 09:00 esta disponible, 09:30 no
        expect(res.body.find(t => t.hora === '09:00').disponible).toBe(true);
        expect(res.body.find(t => t.hora === '09:30').disponible).toBe(false);
    });
});