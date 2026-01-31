import express from 'express';
import { addvehicle, assignDriverToVehicle, getVehicleById} from '../controllers/vehicle.controller'
const router = express.Router();

router.post('/vehicle/add', addvehicle);
router.patch('/vehicles/assign-driver/:vehicleId', assignDriverToVehicle);
router.get('/vehicle/:id', getVehicleById);

export default router;