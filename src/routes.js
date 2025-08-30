import { Router} from "express";
import CreatePacientController from './controllers/paciente/CreatePacientController.js';
import ListPacientController from "./controllers/paciente/ListPacientController.js";
import UpdatePacientController from "./controllers/paciente/UpdatePacientController.js";
import DeletePacientController from "./controllers/paciente/DeletePacientController.js";

const router = Router();

router.get("/pacientes/list", new ListPacientController().handle);
router.post("/pacientes", new CreatePacientController().handle);
router.put("/pacientes/:id", new UpdatePacientController().handle);
router.delete("/pacientes/:id", new DeletePacientController().handle);



export default router;


