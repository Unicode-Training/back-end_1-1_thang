import { Worker } from "bullmq";
import { QUEUE_JOB, QUEUE_NAME } from "../constants/queue.constant";
import { workerConnection } from "../libs/bullmq";
import { CompanyAIService } from "../services/company-ai.service";
import { JobAIService } from "../services/job-ai.service";
import { JobSuggestAIService } from "../services/job-suggest-ai.service";

new Worker(QUEUE_NAME.AUTO_AI, async (job) => {
    switch (job.name) {
        case QUEUE_JOB.AUTO_APPROVE_COMPANY:
            console.log('AUTO_APPROVE_COMPANY');
            await CompanyAIService.autoReviewCompanyPending();
            break;
        case QUEUE_JOB.AUTO_APPROVE_JOB:
            console.log('AUTO_APPROVE_JOB');
            await JobAIService.autoReviewJobPending();
            break;
        case QUEUE_JOB.AUTO_SUGGEST_JOB:
            console.log('AUTO_SUGGEST_JOB');
            await JobSuggestAIService.autoSuggestJob();
            break;
        default:
            throw new Error(`Job: ${job.name} not exist`);
    }
}, {
    connection: workerConnection
})