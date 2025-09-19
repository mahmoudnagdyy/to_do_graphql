import { GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";
import { taskObjectType } from "../../utils/graphql.types.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { allSystemRoles } from "../../utils/systemRoles.js";
import { getClient } from "../../utils/redis.js";



export const getAllTasksResolve = {
    type: new GraphQLObjectType({
        name: "getTasksReturnObject",
        fields: {
            message: { type: GraphQLString },
            tasks: { type: new GraphQLList(taskObjectType) },
        },
    }),
    args: {
        authurization: { type: GraphQLString },
    },
    resolve: async (__, args) => {
        const { authurization } = args;
        if (!authurization) {
            return new Error("Authurization Token Is Required");
        }

        /* ==== Authentication & Authurization ==== */
        const authResult = await authMiddleware({
            authurization,
            apiRoles: [allSystemRoles.admin],
        });
        if (!authResult._id) {
            return authResult;
        }

        const user = authResult;
        let tasks = [];

        if (await getClient().get(`${user._id}_tasks`)) {
            tasks = JSON.parse(await getClient().get(`${user._id}_tasks`));
        } else {
            tasks = await taskModel.find({ userId: user._id });
            await getClient().set(`${user._id}_tasks`, JSON.stringify(tasks));
        }

        return {
            message: "All Tasks",
            tasks,
        };
    },
};