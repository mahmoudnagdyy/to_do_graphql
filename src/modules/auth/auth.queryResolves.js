import { GraphQLString } from "graphql";
import jwt from 'jsonwebtoken'
import userModel from "../../../DB/models/User.model.js";
import { sendEmail } from "../../utils/emailService.js";


export const confirmEmailResolve = {
    type: GraphQLString,
    args: {
        token: { type: GraphQLString },
    },
    resolve: async (__, args) => {
        const {token} = args

        const decoded = jwt.verify(token, process.env.CONFIRM_TOKEN_SIGNATURE)
        if(!decoded){
            return new Error('In-valid Token')
        }

        const checkUser = await userModel.findById(decoded.id)
        if(!checkUser){
            return new Error('User Not Found')
        }

        if(checkUser.isConfirmed){
            return new Error('Email Already Confirmed')
        }

        const user = await userModel.updateOne({_id: decoded.id}, {isConfirmed: true})

        sendEmail({
            to: checkUser.email,
            subject: 'Email Confirmed',
            html: `
                <p>Email Confirmed Successfully, Now you can login</p>
            `
        })

        return user.modifiedCount? 'Email Confirmed Successfully' : 'Email is not confirmed'
    },
};