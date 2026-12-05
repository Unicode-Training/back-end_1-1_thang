import express from "express";
import { dashboardController } from "../controllers/admin/dashboard.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import { jobController } from "../controllers/admin/job.controller";
import { validate } from "../middlewares/validate.middleware";
import { jobUpdateStatusManySchema, jobUpdateStatusSchema } from "../validators/admin/job.validator";
import { jobApproveController } from "../controllers/admin/job-approve.controller";
import { jobApproveCreateSchema, jobApproveStatusSchema } from "../validators/admin/job-approve.validator";
import { userController } from "../controllers/admin/user.controller";
import { companyController } from "../controllers/admin/company.controller";
import { companyRejectedSchema } from "../validators/admin/company.validator";
const router = express.Router();
router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));
router.get('/dashboard', dashboardController.findAll);
router.get('/jobs', jobController.findAll);
router.get('/jobs/:id', jobController.find);
router.patch('/jobs/:id/status', validate(jobUpdateStatusSchema), jobController.updateStatus);
router.patch('/jobs/status', validate(jobUpdateStatusManySchema), jobController.updateManyStatus);
router.get('/jobs/:jobId/approve-logs', jobApproveController.findByJob);
router.post('/jobs/:jobId/approve-logs', validate(jobApproveCreateSchema), jobApproveController.create);
router.patch('/jobs/approve-logs/:logId', validate(jobApproveStatusSchema), jobApproveController.updateStatus);

router.get('/users', userController.findAll);
router.get('/users/:id', userController.find);
router.patch('/users/:id/approve', userController.approve);
router.patch('/users/:id/block', userController.block);
router.patch('/users/:id/unblock', userController.unblock);
router.get('/users/:id/staff', userController.staffEmployer);

router.get('/company', companyController.findAll);
router.get('/company/:id', companyController.find);
router.patch('/company/:id/approve', companyController.approve);
router.patch('/company/:id/rejected', validate(companyRejectedSchema), companyController.rejected);

export default router;