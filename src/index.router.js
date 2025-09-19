import { createHandler } from "graphql-http/lib/use/express";
import { authGraphqlSchema } from "./modules/auth/auth.graphQlSchema.js";
import { connectDB } from "../DB/connection.js";
import { taskGraphqlSchema } from "./modules/task/task.graphQlSchema.js";
import { redisConnect } from "./utils/redis.js";
import { userGraphqlSchema } from "./modules/user/user.graphQlSchema.js";
import { removeEmailCron } from "./utils/crons.js";

export const bootstrap = (app, express) => {
    app.use(express.json());

    app.use("/auth", createHandler({ schema: authGraphqlSchema }));
    app.use('/task', createHandler({schema: taskGraphqlSchema}))
    app.use('/user', createHandler({schema: userGraphqlSchema}))

    app.use("*root", (req, res, next) => {
        return res.send("404 Page Not Found");
    });

    connectDB()
    redisConnect()
    removeEmailCron()
};
 