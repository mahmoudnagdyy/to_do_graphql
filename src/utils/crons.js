import schedule from 'node-schedule'
import userModel from '../../DB/models/User.model.js';


export const removeEmailCron = () => {
    schedule.scheduleJob("0 0 0 * * *", async function () {
        await userModel.deleteMany({isConfirmed: false})
    });
}