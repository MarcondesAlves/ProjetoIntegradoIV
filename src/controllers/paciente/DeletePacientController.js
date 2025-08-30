import DeletePacientService from "../../services/pacientes/DeletePacientService.js";

class DeletePacientController {
  async handle(req, res) {
    // Pegamos o ID que vem dos parâmetros da URL (ex: /pacientes/123)
    const { id } = req.params;

    const deletePacientService = new DeletePacientService();

    try {
      const result = await deletePacientService.execute({ id });

      // Retorna uma resposta de sucesso. 204 significa "sucesso, sem conteúdo para retornar"
      return res.status(204).send();
    } catch (error) {
      // Se o serviço lançar um erro (ex: paciente não encontrado), retornamos 400
      return res.status(400).json({ error: error.message });
    }
  }
}

export default DeletePacientController;