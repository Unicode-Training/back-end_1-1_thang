import express from "express";
import { companyController } from "../../controllers/employer/company.controller";
import { validate } from "../../middlewares/validate.middleware";
import { createCompanySchema, updateCompanySchema } from "../../validators/employer/company.validator";
import { companyDocumentController } from "../../controllers/employer/company-document.controller";
import { createCompanyDocumentSchema, updateCompanyDocumentSchema } from "../../validators/employer/company-document.validator";
import { employerProfileController } from "../../controllers/employer/employer-profile.controller";
import { assignEmployerProfileSchema, companyEmployerProfileSchema, createEmployerProfileSchema } from "../../validators/employer/employer-profile.validator";
import { companyAddressController } from "../../controllers/employer/company-address.controller";
import { createCompanyAddressSchema, updateCompanyAddressSchema } from "../../validators/employer/company-address.validator";
import { scaleController } from "../../controllers/employer/scale.controller";
import { companyVerifyMiddleware } from "../../middlewares/company-verify.middleware";
const router = express.Router();

//DOCUMENT
router.get('/company/documents', companyDocumentController.findAll);
router.post('/company/documents', validate(createCompanyDocumentSchema), companyDocumentController.create);
router.patch('/company/documents/:id', validate(updateCompanyDocumentSchema), companyDocumentController.update);
router.delete('/company/documents/:id', companyDocumentController.delete);

//PROFILES
router.get('/company/profiles', companyVerifyMiddleware, employerProfileController.findAll);
router.post('/company/profiles', companyVerifyMiddleware, validate(createEmployerProfileSchema), employerProfileController.create);
router.patch('/company/profiles/assign', companyVerifyMiddleware, validate(assignEmployerProfileSchema), employerProfileController.assignProfile);
router.patch('/company/profiles/:id/status', companyVerifyMiddleware, validate(companyEmployerProfileSchema), employerProfileController.verifyProfile);
router.delete('/company/profiles/:id', companyVerifyMiddleware, employerProfileController.delete);

//ADDRESS
router.post('/company/address', validate(createCompanyAddressSchema), companyAddressController.create);
router.patch('/company/address/:id/headquarter', companyAddressController.updateHeadquarter);
router.patch('/company/address/:id', validate(updateCompanyAddressSchema), companyAddressController.update);
router.delete('/company/address/:id', companyAddressController.delete);

//COMPANY
router.post('/company', validate(createCompanySchema), companyController.create);
router.patch('/company', validate(updateCompanySchema), companyController.update);
router.delete('/company', companyController.delete);

//Scale
router.get('/company/scale', scaleController.findAll);

export default router;