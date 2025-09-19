import { GraphQLObjectType, GraphQLString } from "graphql";
import { userObjectType } from "../../utils/graphql.types.js";
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { allSystemRoles } from "../../utils/systemRoles.js";



export const getUserResolve = {
    type: new GraphQLObjectType({
        name: 'getUserReturnObject',
        fields: {
            message: {type: GraphQLString},
            user: {type: userObjectType}
        }
    }),
    args: {
        authurization: {type: GraphQLString}
    },
    resolve: async (__, args) => {
        const {authurization} = args
        if(!authurization){
            return new Error('Authurization Token Is Required')
        }

        /* ==== Authurization & Authentication ==== */
        const authResult = await authMiddleware({authurization, apiRoles: [allSystemRoles.admin, allSystemRoles.user]})
        if(!authResult._id){
            return authResult
        }
        const user = authResult

        return {
            message: 'Done',
            user
        }
    }
}