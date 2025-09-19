import { GraphQLInt, GraphQLObjectType, GraphQLString } from "graphql";
import { userObjectType } from "../../utils/graphql.types.js";
import userModel from '../../../DB/models/User.model.js'
import { validationMiddleware } from "../../middleware/validation.js";
import * as userValidators from './auth.validationSchema.js'
import {sendEmail} from '../../utils/emailService.js'
import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";



export const signupResolve = {
    type: new GraphQLObjectType({
        name: 'signupReturnObject',
        fields: {
            message: {type: GraphQLString},
            user: {type: userObjectType}
        }
    }),
    args: {
        name: {type: GraphQLString},
        email: {type: GraphQLString},
        password: {type: GraphQLString},
        age: {type: GraphQLInt},
        gender: {type: GraphQLString}
    },
    resolve: async (__, args) => {
        // Validation Check
        const validationResult = validationMiddleware(userValidators.signupSchema, args)
        if(validationResult != true){
            return validationResult; 
        }

        const checkUser = await userModel.findOne({email: args.email})
        if(checkUser){
            return new Error('Email Already Exist')
        }

        const user = new userModel(args)
        await user.save()

        const token = jwt.sign({id: user._id}, process.env.CONFIRM_TOKEN_SIGNATURE, {expiresIn: '1d'})
        const confirmQuery = `query{confirmEmail(token: "${token}")}`
        const confirmUrl = `http://localhost:5050/auth?query=${encodeURIComponent(confirmQuery)}`;

        sendEmail({
            to: user.email,
            subject: "Confirm Your Email",
            html: `
                <p>Click on the link below to confirm your email</p>
                <a href="${confirmUrl}">confirm</a>
            `,
        });

        return {
            message: "Signup successful, please confirm your email.",
            user,
        };
    }
}



export const loginResolve = {
    type: new GraphQLObjectType({
        name: 'loginReturnObject',
        fields: {
            message: {type: GraphQLString},
            token: {type: GraphQLString}
        }
    }),
    args: {
        email: {type: GraphQLString},
        password: {type: GraphQLString}
    },
    resolve: async (__, args) => {
        const {email, password} = args
        
        const user = await userModel.findOne({email})
        if (!user) {
            return new Error("Email Not Found");
        }

        const checkPassword = bcrypt.compareSync(password, user.password)
        if(!checkPassword){
            return new Error('Wrong Email Or Password')
        }

        if(!user.isConfirmed){
            return new Error('Please Confirm Your Email First')
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.LOGIN_TOKEN_SIGNATURE,
            {expiresIn: '1d'}
        );

        return {
            message: 'User Loggedin Successfully',
            token
        }
    }
}