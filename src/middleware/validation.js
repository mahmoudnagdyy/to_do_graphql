import { Types } from "mongoose";



export const validationMiddleware = (schema, data) => {
    const validationResult = []
    const result = schema.validate(data, { abortEarly: false });
    
    if (result.error) {
        for (const err of result.error.details) {
            validationResult.push(err.message)
        }
    }

    if(validationResult.length){
        return new Error(validationResult);
    }
    return true
}


export const idCustomValidation = (value, helpers) => {
    return Types.ObjectId.isValid(value)? value : helpers.message('In-valid Id')
}