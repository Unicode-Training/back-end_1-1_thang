import { prisma } from "../libs/prisma";
import { LogLevel, LogService } from "../prisma/generated/prisma/enums";
import { LoggingQuery } from "../types/logging.type";

export const loggingService = {
    findAll(query: LoggingQuery) {
        const { service, level, message, page = 1, limit = 10 } = query;
        const where = {
            ...(service && {
                service
            }),
            ...(level && {
                level
            }),
            ...(message && {
                message: {
                    contains: message
                }
            }),

        };
        return Promise.all([
            prisma.logging.findMany(
                {
                    orderBy: {
                        createdAt: 'desc'
                    },
                    where,
                    take: +limit,
                    skip: (page - 1) * limit
                }
            ),
            prisma.logging.count({ where })
        ])
    },
    log(service: LogService, level: LogLevel, message: string, stack?: string) {
        return prisma.logging.create({
            data: {
                service,
                level,
                message,
                stack: stack!
            }
        })
    }
}