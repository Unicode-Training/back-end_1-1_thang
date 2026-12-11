import express from "express";
import { jobController } from "../../controllers/employer/job.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createJobSchema } from "../../validators/employer/job.validator";
import { jobApplyController } from "../../controllers/employer/job-apply.controller";
import { updateApplyJobStatusSchema } from "../../validators/employer/apply-job.validator";
import { candidateController } from "../../controllers/employer/candidate.controller";
import { candidateSavedController } from "../../controllers/employer/candidate-saved.controller";
import { jobApproveController } from "../../controllers/employer/job-approve.controller";
import { jobApproveUpdateSchema } from "../../validators/employer/job-approve.validator";
import { companyAddressController } from "../../controllers/employer/company-address.controller";
import { staticsController } from "../../controllers/employer/statics.controller";
import { companyVerifyMiddleware } from "../../middlewares/company-verify.middleware";
import { employerProfileController } from "../../controllers/employer/employer-profile.controller";
import { updateCurrentProfileSchema } from "../../validators/employer/employer-profile.validator";

const router = express.Router();

//Company
router.get('/company/address', companyAddressController.findAll);

//CURRENT PROFILE
router.get('/current-profile', employerProfileController.currentProfile);
router.patch('/current-profile', validate(updateCurrentProfileSchema), employerProfileController.updateCurrentProfile);

//Company Verify Middleware
router.use(companyVerifyMiddleware);

//JOB
router.get('/jobs', jobController.findAll);
router.get('/jobs/:id', jobController.find);
router.post('/jobs', validate(createJobSchema), jobController.create);
router.patch('/jobs/:id', jobController.update);
router.delete('/jobs/:id', jobController.delete);

//APPLY
router.get('/apply', jobApplyController.findAll);
router.get('/apply/:id', jobApplyController.find);
router.patch('/apply/:id/status', validate(updateApplyJobStatusSchema), jobApplyController.updateApplyStatus);

//CANDIDATE
router.get('/candidate', candidateController.findAll);
router.get('/candidate/:id', candidateController.find);

//CANDIDATE SAVED
router.get('/candidate/saved', candidateSavedController.findAllSaved);
router.post('/candidate/:candidateId/saved', candidateSavedController.saved);
router.delete('/candidate/:candidateId/saved', candidateSavedController.unsaved);

//JOB APPROVE
router.get('/jobs/:jobId/approve-logs', jobApproveController.findByJob);
router.patch('/jobs/approve-logs/:logId', validate(jobApproveUpdateSchema), jobApproveController.update)

//STATS
router.get('/stats', staticsController.countAll);

export default router;