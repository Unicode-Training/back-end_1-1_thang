import express, { Request, Response } from "express";
import { industryController } from "../controllers/public/industry.controller";
import { jobController } from "../controllers/public/job.controller";
import { provinceController } from "../controllers/province.controller";
import { companyController } from "../controllers/public/company.controller";
import { expController } from "../controllers/public/exp.controller";
import { salaryController } from "../controllers/public/salary.controller";
import { workController } from "../controllers/public/work.controller";
import { skillController } from "../controllers/public/skill.controller";
import { levelController } from "../controllers/public/level.controller";
import { interestController } from "../controllers/public/interest.controller";
import { AIService } from "../services/ai.service";
const router = express.Router();
router.get('/', (req: Request, res: Response) => {
    res.json({
        message: 'welcome'
    })
});

router.get('/industry', industryController.findAll);
router.get('/jobs', jobController.findAll);
router.get('/jobs/:id/related', jobController.related);
router.get('/jobs/:id', jobController.find);
router.get('/province', provinceController.findAllProvince)
router.get('/ward', provinceController.findAllWard)
router.get('/company', companyController.findAll);
router.get('/exp', expController.findAll);
router.get('/salary', salaryController.findAll);
router.get('/works', workController.findAll);
router.get('/skills', skillController.findAll);
router.get('/levels', levelController.findAll);
router.get('/interests', interestController.findAll);

router.post('/test-ai', async (req: Request, res: Response) => {
    await AIService.approveCompany();
    return res.json({})
})

export default router;