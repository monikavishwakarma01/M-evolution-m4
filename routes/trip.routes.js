import express from 'express';
import{
    createTrip,
    getTripById,
    updateTrip,
    deleteTrip
} from '../controllers/trip.controller.js';

const router  = express.Router();

router.post('/trips/create', createTrip);
router.get("/trips/:id", getTripById);
router.put('/trips/update/:id', updateTrip);
router.delete('/trips/delete/:id', deleteTrip);

export default router;