import { GraphQLObjectType, GraphQLSchema } from "graphql";
import * as taskMutationResolves from './task.mutationResolves.js'
import * as taskQueryResolves from './task.queryResolves.js'



export const taskGraphqlSchema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: "mainTaskQuery",
        fields: {
            getAllTasks: taskQueryResolves.getAllTasksResolve,
        },
    }),

    mutation: new GraphQLObjectType({
        name: "mainTaskMutation",
        fields: {
            addTask: taskMutationResolves.addTaskResolve,
            updateTask: taskMutationResolves.updateTaskResolve,
            deleteTask: taskMutationResolves.deleteTaskResolve,
        },
    }),
});