import { prisma } from "../../prisma.js";

class DeletePacientService {
  async execute({ id }) {
    
    const pacientExists = await prisma.paciente.findUnique({
      where: {
        id: id,
      },
    });

    if (!pacientExists) {
      
      throw new Error("Paciente não encontrado.");
    }
    await prisma.paciente.delete({
      where: {
        id: id,
      },
    });

    return { message: "Paciente deletado com sucesso." };
  }
}

export default DeletePacientService;