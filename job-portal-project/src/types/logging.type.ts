import { LogLevel, LogService } from "../prisma/generated/prisma/enums"

export type LoggingQuery = {
    service: LogService;
    level: LogLevel;
    message: string;
    page: number;
    limit: number;
}