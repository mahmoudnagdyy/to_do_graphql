import Joi from "joi";
import { idCustomValidation } from "../../middleware/validation.js";



export const addTaskSchema = Joi.object({
    title: Joi.string().min(3).max(20),
    authurization: Joi.string()
}).required().options({presence: 'required'})


export const updateTaskSchema = Joi.object({
    title: Joi.string().min(3).max(20),
    taskId: Joi.string().custom(idCustomValidation),
    authurization: Joi.string()
}).required().options({presence: 'required'})


export const deleteTaskSchema = Joi.object({
    taskId: Joi.string().custom(idCustomValidation),
    authurization: Joi.string()
}).required().options({presence: 'required'})