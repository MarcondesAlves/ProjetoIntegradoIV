import { prisma } from '../../prisma.js';

class CreatePacienteService {
  async execute({ nome, cpf, idade, email, telefone, endereco }) {
    const pacientAlreadyExists = await prisma.paciente.findFirst({
      where: {
        OR: [{ cpf: cpf }, { email: email }],
      },
    });

    if (pacientAlreadyExists) {
      throw new Error("Paciente já existe");
    }

    const paciente = await prisma.paciente.create({
      data: {
        nome,
        cpf,
        idade,
        email,
        telefone,
        endereco,
      },
    });

    return paciente;
  }
}

export default CreatePacienteService;
