import { Request, Response } from "express";
import { jobApproveService } from "../../services/admin/job-approve.service";

export const jobApproveController = {
    async findByJob(req: Request, res: Response) {
        const { jobId } = req.params;
        const data = await jobApproveService.findByJob(+jobId!);
        return res.json({
            data,
            success: true,
            message: "Get job approve log success"
        })
    },

    async create(req: Request, res: Response) {
        const { jobId } = req.params;

        const data = await jobApproveService.create(+jobId!, req.body);

        return res.json({
            data,
            success: true,
            message: "Create"
        })
    },

    async updateStatus(req: Request, res: Response) {
        const { logId } = req.params;
        const data = await jobApproveService.updateStatus(+logId!, req.body);
        return res.json({
            data,
            success: true,
            message: "Update approve status success"
        })
    }
}