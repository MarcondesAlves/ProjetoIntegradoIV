import { prisma } from "../../prisma.js";

class UpdatePacientService {
  async execute({ id, nome, idade, telefone, endereco }) {
    const pacientExists = await prisma.paciente.findUnique({
      where: {
        id: id,
      },
    });

    if (!pacientExists) {
      throw new Error("Paciente não encontrado.");
    }

    
    const updatedPaciente = await prisma.paciente.update({
      where: {
        id: id, 
      },
      data: {  
        nome: nome,
        idade: idade,
        telefone: telefone,
        endereco: endereco,
      },
    });

    return updatedPaciente;
  }
}

export default UpdatePacientService;