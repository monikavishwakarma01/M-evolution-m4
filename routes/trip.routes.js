import express from 'express';
import{
    createTrip,
    getTripById,
    updateTrip,
    deleteTrip
} from '../controllers/trip.controller.js';

const router  = express.Router();

router.post('/trip/create', createTrip);
router.get("/trip/:id", getTripById);
router.put('/trip/update/:id', updateTrip);
router.delete('/trip/delete/:id', deleteTrip);

export default router;