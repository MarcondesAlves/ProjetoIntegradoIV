import DeletePacientService from "../../services/pacientes/DeletePacientService.js";

class DeletePacientController {
  async handle(req, res) {
    const { id } = req.params;

    const deletePacientService = new DeletePacientService();

    try {
      const result = await deletePacientService.execute({ id });

      
      return res.status(204).send();
    } catch (error) {
      
      return res.status(400).json({ error: error.message });
    }
  }
}

export default DeletePacientController;