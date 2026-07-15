import type { FastifyInstance } from 'fastify';

import {
  obtenerCitas,
  obtenerCitasId,
  crearCita,
  actualizarCita,
  eliminarCita
} from '../controllers/cita.controller';

export const citaRouter = (app: FastifyInstance) => {

  app.get('/citas', obtenerCitas);

  app.get('/citas/:id', async (req, reply) => {
    try {
      const { id } = req.params as any;
      return await obtenerCitasId(id);
    } catch (error) {
      reply.code(404).send({
        error: 'No se encontro la cita con ese ID'
      });
    }
  });

  app.post('/citas', async (req, reply) => {
    try {
      return await crearCita(req.body);
    } catch (error: any) {
      reply.code(400).send({
        error: error.message
      });
    }
  });

  app.put('/citas/:id', async (req, reply) => {
    try {
      const { id } = req.params as any;
      return await actualizarCita(id, req.body);
    } catch (error) {
      reply.code(400).send({
        error: 'No se pudo actualizar cita'
      });
    }
  });

  app.delete('/citas/:id', async (req, reply) => {
    try {
      const { id } = req.params as any;
      return await eliminarCita(id);
    } catch (error) {
      reply.code(404).send({
        error: 'No se pudo eliminar cita'
      });
    }
  });

};
