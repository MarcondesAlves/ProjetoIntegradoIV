import UpdatePacientService from "../../services/pacientes/UpdatePacientService.js";

class UpdatePacientController {
  async handle(req, res) {
    const { id } = req.params;
    const { nome, idade, telefone, endereco } = req.body;

    const updatePacientService = new UpdatePacientService();

    try {
      const paciente = await updatePacientService.execute({
        id,
        nome,
        idade,
        telefone,
        endereco,
      });

      return res.json(paciente);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

export default UpdatePacientController; 