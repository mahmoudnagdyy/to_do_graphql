import { GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";
import { userObjectType } from "../../utils/graphql.types.js";
import { validationMiddleware } from "../../middleware/validation.js";
import * as userValidators from './user.validationSchema.js'
import { authMiddleware } from "../../middleware/auth.middleware.js";
import { allSystemRoles } from "../../utils/systemRoles.js";
import bcrypt from "bcryptjs";
import userModel from "../../../DB/models/User.model.js";
import taskModel from "../../../DB/models/Task.model.js";



export const updateUserResolve = {
    type: new GraphQLObjectType({
        name: "updateUserReturnObject",
        fields: {
            message: { type: GraphQLString },
            user: { type: userObjectType },
        },
    }),
    args: {
        name: { type: GraphQLString },
        password: { type: GraphQLString },
        age: { type: GraphQLInt },
        gender: { type: GraphQLString },
        authurization: { type: GraphQLString },
    },
    resolve: async (__, args) => {
        const { name, password, age, gender, authurization } = args;

        /* ==== Validation Check ==== */
        const validationResult = validationMiddleware(
            userValidators.updateUserSchema,
            { name, password, age, gender }
        );
        if (validationResult !== true) {
            return validationResult;
        }

        /* ==== Authentication & Authurization ==== */
        const authResult = await authMiddleware({authurization, apiRoles: [allSystemRoles.admin]})
        if(!authResult._id){
            return authResult
        }
        const user = authResult

        if(!name && !age && !gender && !password){
            return new Error('Old and new data are same, You must enter new data!')
        }

        if(name){
            if(user.name == name.toLowerCase()){
                return new Error('Old And New Name Are Same')
            }
            user.name = name
        }

        if(age){
            if(user.age == age){
                return new Error('Old And New Age Are Same')
            }
            user.age = age
        }

        if(gender){
            if (user.gender == gender) {
                return new Error("Old And New Gender Are Same");
            }
            user.gender = gender;
        }

        if(password){
            const checkPassword = bcrypt.compareSync(password, user.password)
            if (checkPassword) {
                return new Error("Old And New Password Are Same");
            }
            user.password = password;
        }

        const saveUser = await user.save()
        return {
            message: "User Updated",
            user: saveUser,
        };
    },
};


export const deleteUserResolve = {
    type: GraphQLString,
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

        const deleteUserTasks = await taskModel.deleteMany({userId: user._id})
        if(!deleteUserTasks.deletedCount){
            return new Error('Tasks were not deleted')
        }

        const deletedUser = await userModel.deleteOne({_id: user._id})
        return deletedUser.deletedCount? 'User Deleted' : 'Delete User Failed'
    }
}