import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";
import {allSystemRoles} from '../../src/utils/systemRoles.js'

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        age: {
            type: Number,
            required: true
        },

        gender: {
            type: String,
            required: true,
            enum: ['male', 'female']
        },

        isConfirmed: {
            type: Boolean,
            default: false
        },

        role: {
            type: String,
            enum: [allSystemRoles.user, allSystemRoles.admin],
            default: allSystemRoles.admin
        }
    },
    {
        timestamps: true
    }
)

userSchema.pre('save', function (next){
    this.password = bcrypt.hashSync(this.password, +process.env.SALT_ROUND)
    next()
})

const userModel = model('User', userSchema)

export default userModel