import express from "express";
import cors from "cors";
import "dotenv/config";
import indexRouter from "./routes/index.route";
import authRouter from "./routes/auth.route";
import employerRouter from "./routes/employer.route";
import candidateRouter from "./routes/candidate.route";
import uploadRouter from "./routes/upload.route";
import adminRouter from "./routes/admin.route";

import "./socket/index";
import "./subscribe/index.subscribe";
import { errorMiddleware, notFoundMiddleware } from "./middlewares/error.middleware";
const app = express();
const PORT = process.env.PORT || 3000;
const routerPrefix = '/api';

//Middleware
app.use(express.json());
app.use(cors());

app.use('/storage', express.static(process.cwd() + '/storage'));

app.use(routerPrefix, indexRouter);
app.use(routerPrefix + '/auth', authRouter);
app.use(routerPrefix + '/employers', employerRouter);
app.use(routerPrefix + '/candidate', candidateRouter);
app.use(routerPrefix + '/uploads', uploadRouter)
app.use(routerPrefix + '/admin', adminRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log('Chạy với cổng ' + PORT);
})