import { Schema, model } from "mongoose";


const taskSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },

        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        isCompleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
)

const taskModel = model('Task', taskSchema)
export default taskModel