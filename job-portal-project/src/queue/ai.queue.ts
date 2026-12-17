import { Queue } from "bullmq";
import { QUEUE_NAME } from "../constants/queue.constant";
import { queueConnection } from "../libs/bullmq";
export const AIQueue = new Queue(QUEUE_NAME.AUTO_AI, {
    connection: queueConnection
});