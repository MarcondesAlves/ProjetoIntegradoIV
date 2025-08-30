import { prisma } from '../../prisma.js';

class ListPacientService { 
  async execute() {
    const pacientes = await prisma.paciente.findMany();
    return pacientes;
  }
}

export default ListPacientService;