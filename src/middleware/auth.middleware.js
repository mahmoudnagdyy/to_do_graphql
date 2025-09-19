import jwt from 'jsonwebtoken'
import userModel from '../../DB/models/User.model.js'


export const authMiddleware = async ({authurization, apiRoles = []}={}) => {
    
    if(!authurization){
        return new Error('Token is required')
    }

    if(!authurization.startsWith('pedri__')){
        return new Error('In-valid Token')
    }

    const token = authurization.split('pedri__')[1]

    const decoded = jwt.verify(token, process.env.LOGIN_TOKEN_SIGNATURE)
    if(!decoded){
        return new Error('Token expired')
    }

    const user = await userModel.findById(decoded.id)
    if(!user){
        return new Error('User Not Found')
    }

    /* ==== Authurization Part ==== */
    if(!apiRoles.includes(user.role)){
        return new Error('You do not have permission.')
    }
    
    return user
}