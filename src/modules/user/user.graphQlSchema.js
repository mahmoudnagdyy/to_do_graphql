import { GraphQLObjectType, GraphQLSchema } from "graphql";
import * as userQueryResolves from './user.queryResolves.js'
import * as userMutationResolves from './user.mutationResolves.js'



export const userGraphqlSchema = new GraphQLSchema({

    query: new GraphQLObjectType({
        name: 'mainUserQuery',
        fields: {
            getUser: userQueryResolves.getUserResolve
        }
    }),

    mutation: new GraphQLObjectType({
        name: 'mainUserMutation',
        fields: {
            updateUser: userMutationResolves.updateUserResolve,
            deleteUser: userMutationResolves.deleteUserResolve
        }
    })

})