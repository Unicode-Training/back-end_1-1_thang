import { QUEUE_JOB } from "../constants/queue.constant";
import { AIQueue } from "../queue/ai.queue";

AIQueue.upsertJobScheduler('auto-approve-company-ai', {
    pattern: "*/5 * * * * *"
}, {
    name: QUEUE_JOB.AUTO_APPROVE_COMPANY
});

AIQueue.upsertJobScheduler('auto-approve-job-ai', {
    pattern: "*/5 * * * * *"
}, {
    name: QUEUE_JOB.AUTO_APPROVE_JOB
});

AIQueue.upsertJobScheduler('auto-suggest-job-ai', {
    pattern: "*/5 * * * * *"
}, {
    name: QUEUE_JOB.AUTO_SUGGEST_JOB
});