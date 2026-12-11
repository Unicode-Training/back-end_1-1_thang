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
import { companyBlockedSchema, companyRejectedSchema } from "../validators/admin/company.validator";
import { expController } from "../controllers/admin/exp.controller";
import { createExpSchema, updateExpSchema } from "../validators/admin/exp.validator";
import { workController } from "../controllers/admin/work.controller";
import { createWorkSchema, updateWorkSchema } from "../validators/admin/work.validator";
import { levelController } from "../controllers/admin/level.controller";
import { createLevelSchema, updateLevelSchema } from "../validators/admin/level.validator";
import { salaryController } from "../controllers/admin/salary.controller";
import { createSalarySchema, updateSalarySchema } from "../validators/admin/salary.validator";
import { skillController } from "../controllers/admin/skill.controller";
import { createSkillSchema, updateSkillSchema } from "../validators/admin/skill.validator";
import { interestController } from "../controllers/admin/interest.controller";
import { createInterestSchema, updateInterestSchema } from "../validators/admin/interest.validator";
import { industryController } from "../controllers/admin/industry.controller";
import { createIndustrySchema, updateIndustrySchema } from "../validators/admin/industry.validator";
import { adminController } from "../controllers/admin/admin.controller";
import { createAdminSchema, updateAdminSchema } from "../validators/admin/admin.validator";
import { reportController } from "../controllers/admin/report.controller";
import { loggingController } from "../controllers/admin/logging.controller";
import { scaleController } from "../controllers/admin/scale.controller";
import { createScaleSchema, updateScaleSchema } from "../validators/admin/scale.validator";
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
router.patch('/company/:id/block', validate(companyBlockedSchema), companyController.block);
router.patch('/company/:id/unblock', companyController.unblock);

router.get('/exps', expController.findAll);
router.post('/exps', validate(createExpSchema), expController.create);
router.get('/exps/:id', expController.find);
router.patch('/exps/:id', validate(updateExpSchema), expController.update);
router.patch('/exps/:id/status', validate(updateExpSchema), expController.updateStatus);
router.delete('/exps/:id', expController.delete);

router.get('/works', workController.findAll);
router.post('/works', validate(createWorkSchema), workController.create);
router.get('/works/:id', workController.find);
router.patch('/works/:id', validate(updateWorkSchema), workController.update);
router.patch('/works/:id/status', validate(updateWorkSchema), workController.updateStatus);
router.delete('/works/:id', workController.delete);

router.get('/levels', levelController.findAll);
router.post('/levels', validate(createLevelSchema), levelController.create);
router.get('/levels/:id', levelController.find);
router.patch('/levels/:id', validate(updateLevelSchema), levelController.update);
router.patch('/levels/:id/status', validate(updateLevelSchema), levelController.updateStatus);
router.delete('/levels/:id', levelController.delete);

router.get('/salary', salaryController.findAll);
router.post('/salary', validate(createSalarySchema), salaryController.create);
router.get('/salary/:id', salaryController.find);
router.patch('/salary/:id', validate(updateSalarySchema), salaryController.update);
router.patch('/salary/:id/status', validate(updateSalarySchema), salaryController.updateStatus);
router.delete('/salary/:id', salaryController.delete);

router.get('/skills', skillController.findAll);
router.post('/skills', validate(createSkillSchema), skillController.create);
router.get('/skills/:id', skillController.find);
router.patch('/skills/:id', validate(updateSkillSchema), skillController.update);
router.patch('/skills/:id/status', validate(updateSkillSchema), skillController.updateStatus);
router.delete('/skills/:id', skillController.delete);

router.get('/scale', scaleController.findAll);
router.post('/scale', validate(createScaleSchema), scaleController.create);
router.get('/scale/:id', scaleController.find);
router.patch('/scale/:id', validate(updateScaleSchema), scaleController.update);
router.delete('/scale/:id', scaleController.delete);

router.get('/interests', interestController.findAll);
router.post('/interests', validate(createInterestSchema), interestController.create);
router.get('/interests/:id', interestController.find);
router.patch('/interests/:id', validate(updateInterestSchema), interestController.update);
router.patch('/interests/:id/status', validate(updateInterestSchema), interestController.updateStatus);
router.delete('/interests/:id', interestController.delete);

router.get('/industry', industryController.findAll);
router.post('/industry', validate(createIndustrySchema), industryController.create);
router.get('/industry/:id', industryController.find);
router.patch('/industry/:id', validate(updateIndustrySchema), industryController.update);
router.patch('/industry/:id/status', validate(updateIndustrySchema), industryController.updateStatus);
router.delete('/industry/:id', industryController.delete);

router.get('/admins', adminController.findAll);
router.post('/admins', validate(createAdminSchema), adminController.create);
router.get('/admins/:id', adminController.find);
router.patch('/admins/:id', validate(updateAdminSchema), adminController.update);
router.patch('/admins/:id/status', validate(updateAdminSchema), adminController.updateStatus);
router.delete('/admins/:id', adminController.delete);

router.get('/reports/stats', reportController.statsCounter);

router.get('/logging', loggingController.findAll);

export default router;