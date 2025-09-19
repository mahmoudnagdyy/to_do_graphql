import Joi from "joi";




export const signupSchema = Joi.object({
    name: Joi. string().min(3).max(20),
    email: Joi.string().email(),
    password: Joi.string().min(6),
    age: Joi.number().min(18).max(90),
    gender: Joi.string().valid('male', 'female')
}).required().options({presence: 'required'})