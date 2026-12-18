import { Router } from 'express';
import { approveBooking, rejectBooking } from '../controllers/adminController';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/roles';

const router = Router();

// PUT /api/v1/admin/bookings/:id/approve (Admin only)
router.put('/bookings/:id/approve', authenticate, authorize('ADMIN'), approveBooking);

// PUT /api/v1/admin/bookings/:id/reject (Admin only)
router.put('/bookings/:id/reject', authenticate, authorize('ADMIN'), rejectBooking);

export default router;
