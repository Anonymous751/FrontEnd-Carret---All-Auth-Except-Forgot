  import dotenv from "dotenv";
  dotenv.config();

  import express from "express";
  import morgan from "morgan";
  import cors from "cors";
  import helmet from "helmet";

  import { connectDB } from "./src/config/db.js";
  import { errorHandler } from "./src/middlewares/error.middleware.js";

  import authRoutes from "./src/routes/auth.routes.js";
  import userRoutes from "./src/routes/user.routes.js";
  import resumeRoutes from "./src/routes/resume.routes.js";
  import jobRoutes from "./src/routes/job.routes.js";
  import applicationRoutes from "./src/routes/application.routes.js"
  import adminRoutes  from "./src/routes/admin.routes.js"
  import uploadAvatar from "./src/routes/uploadAvatar.routes.js"
  import notificationRoutes from "./src/routes/notification.routes.js"
  import subscriptionRoutes from "./src/routes/subscription.routes.js"

  import cookieParser from "cookie-parser";
  const allowedOrigins = ["http://localhost:5173"]; 

  const app = express();
  connectDB(app);
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(express.json());
  app.use(cookieParser());
  app.use(express.urlencoded({ extended: true }));
  app.use(errorHandler);
  app.use(
    cors({
      origin: "http://localhost:5173",       // cannot be '*'
      credentials: true,            // allow cookies
    })
  );


  app.use("/api/auth", authRoutes);
  app.use("/api/users", userRoutes);
  app.use("/api/resumes", resumeRoutes);
  app.use("/api/jobs", jobRoutes);
  app.use("/api/applications", applicationRoutes);
  app.use("/api/admin", adminRoutes)
  app.use("/api/avatar", uploadAvatar)
  app.use("/api/notification", notificationRoutes)
  app.use("/api/subscription", subscriptionRoutes)

  export default app;
