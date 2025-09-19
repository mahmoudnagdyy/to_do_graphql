import { GraphQLObjectType, GraphQLSchema, GraphQLString } from "graphql";
import * as mutationResolves from "./auth.mutationResolves.js";
import * as queryResolves from "./auth.queryResolves.js";


export const authGraphqlSchema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: "mainAuthQuery",
        fields: {
            confirmEmail: queryResolves.confirmEmailResolve,
        },
    }),

    mutation: new GraphQLObjectType({
        name: "mainAuthMutation",
        fields: {
            signup: mutationResolves.signupResolve,
            login: mutationResolves.loginResolve
        },
    }),
});