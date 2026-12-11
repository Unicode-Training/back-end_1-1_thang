import { Request, Response } from "express";
import { jobApproveService } from "../../services/employer/job-approve.service";
export const jobApproveController = {
    async findByJob(req: Request, res: Response) {
        const { jobId } = req.params;
        const data = await jobApproveService.findByJob(+jobId!, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Get job approve log success"
        })
    },

    async update(req: Request, res: Response) {
        const { logId } = req.params;
        const data = await jobApproveService.update(+logId!, req.body, req.companyId!);
        return res.json({
            data,
            success: true,
            message: "Update approve status success"
        })
    }
}