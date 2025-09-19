import { GraphQLList, GraphQLObjectType, GraphQLString } from "graphql";
import { validationMiddleware } from "../../middleware/validation.js";
import * as taskValidators from './task.validationSchema.js'
import taskModel from '../../../DB/models/Task.model.js'
import {authMiddleware} from '../../middleware/auth.middleware.js'
import { allSystemRoles } from "../../utils/systemRoles.js";
import { taskObjectType } from "../../utils/graphql.types.js";
import userModel from "../../../DB/models/User.model.js";
import { getClient } from "../../utils/redis.js";
import { get } from "mongoose";



export const addTaskResolve = {
    type: new GraphQLObjectType({
        name: "addTaskReturnObject",
        fields: {
            message: {type: GraphQLString},
            task: {type: taskObjectType},
        },
    }), 
    args: {
        title: { type: GraphQLString },
        authurization: { type: GraphQLString },
    },
    resolve: async (__, args) => {
        
        const { title, authurization } = args;

        /* ===== Validation Check ===== */
        const validationResult = validationMiddleware(
            taskValidators.addTaskSchema,
            args
        );
        if (validationResult !== true) {
            return validationResult;
        }

        /* ===== Authurization & Authentication Check ===== */
        const authResult = await authMiddleware({
            authurization,
            apiRoles: [allSystemRoles.admin],
        });

        if (!authResult?._id) {
            return authResult;
        }

        const user = authResult;

        const checkTask = await taskModel.findOne({ title });
        if (checkTask) {
            return new Error("Task Already Exist");
        }

        const task = await taskModel.create({ title, userId: user._id });
        if (!task) {
            return new Error("Create Task Failed");
        }

        if(await getClient().get(`${user._id}_tasks`)){
            await getClient().DEL(`${user._id}_tasks`)
        }

        return {
            message: "Task Created",
            task,
        };
    },
};


export const updateTaskResolve = {
    type: new GraphQLObjectType({
        name: "updateTaskReturnObject",
        fields: {
            message: { type: GraphQLString },
            task: { type: taskObjectType },
        },
    }),
    args: {
        authurization: { type: GraphQLString },
        taskId: {type: GraphQLString},
        title: { type: GraphQLString },
    },
    resolve: async(__, args) => {
        
        const { title, taskId, authurization } = args;

        /* ==== Validation Check ==== */
        const validationResult = validationMiddleware(taskValidators.updateTaskSchema, args)
        if(validationResult !== true){
            return validationResult
        }
        
        /* ==== Authentication & Authurization Check ==== */
        const authResult = await authMiddleware({ authurization, apiRoles: [allSystemRoles.admin] });
        if(!authResult._id){
            return authResult
        }
        const user = authResult

        const checkTask = await taskModel.findById(taskId);
        if (!checkTask) {
            return new Error("Task Not Found");
        }

        if (checkTask.title == title.toLowerCase()) {
            return new Error("Old and New title are same");
        }

        const checkTitle = await taskModel.findOne({title})
        if (checkTitle) {
            return new Error("Task Already Exist"); 
        }

        checkTask.title = title
        const task = await checkTask.save()

        if (await getClient().get(`${user._id}_tasks`)) {
            await getClient().DEL(`${user._id}_tasks`);
        }

        return {
            message: 'Task Updated',
            task
        }
    }
};


export const deleteTaskResolve = {
    type: GraphQLString,
    args: {
        taskId: { type: GraphQLString },
        authurization: { type: GraphQLString },
    },
    resolve: async (__, args) => {
        const { taskId, authurization } = args;

        /* ==== Validation ==== */
        const validationResult = validationMiddleware(taskValidators.deleteTaskSchema, args)
        if(validationResult !== true){
            return validationResult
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

        const checkTask = await taskModel.findById(taskId);
        if (!checkTask) {
            return new Error("Task Not Found");
        }

        const task = await taskModel.deleteOne({ _id: taskId });

        if (await getClient().get(`${user._id}_tasks`)) {
            await getClient().DEL(`${user._id}_tasks`);
        }

        return task.deletedCount ? "Task Deleted" : "Delete Task Failed";
    },
};