import { Request, Response } from "express";
import { jobApproveService } from "../../services/employer/job-approve.service";
export const jobApproveController = {
    async findByJob(req: Request, res: Response) {
        const { jobId } = req.params;
        const userId = req.user?.id;
        const data = await jobApproveService.findByJob(+jobId!, userId!);
        return res.json({
            data,
            success: true,
            message: "Get job approve log success"
        })
    },

    async update(req: Request, res: Response) {
        const { logId } = req.params;
        const userId = req.user?.id;
        const data = await jobApproveService.update(+logId!, req.body, userId!);
        return res.json({
            data,
            success: true,
            message: "Update approve status success"
        })
    }
}