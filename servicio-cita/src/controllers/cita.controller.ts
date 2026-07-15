import { Cita } from '../models/cita.model';

const PACIENTE_SERVICE_URL = process.env.PACIENTE_SERVICE_URL || 'http://localhost:3001/api/pacientes/';
const MEDICO_SERVICE_URL = process.env.MEDICO_SERVICE_URL || 'http://localhost:3002/api/medicos/';

export const obtenerCitas = async () => {
  return await Cita.findAll();
};

export const obtenerCitasId = async (id: number) => {
  const cita = await Cita.findByPk(id);

  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  return cita;
};

export const crearCita = async (data: any) => {
  const resPaciente = await fetch(
    `${PACIENTE_SERVICE_URL}${data.pacienteId}`
  );

  if (!resPaciente.ok) {
    throw new Error('Paciente no Existe');
  }

  const resMedico = await fetch(
    `${MEDICO_SERVICE_URL}${data.medicoId}`
  );

  if (!resMedico.ok) {
    throw new Error('Medico no Existe');
  }

  return await Cita.create(data);
};

export const actualizarCita = async (id: number, data: any) => {
  const cita = await Cita.findByPk(id);

  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  await cita.update(data);

  return cita;
};

export const eliminarCita = async (id: number) => {
  const cita = await Cita.findByPk(id);

  if (!cita) {
    throw new Error('Cita no encontrada');
  }

  await cita.destroy();

  return {
    mensaje: 'Eliminado correctamente'
  };
};
