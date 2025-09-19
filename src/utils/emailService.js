import nodemailer from 'nodemailer'


export const sendEmail = async ({from=process.env.EMAIL, to, cc, bcc, subject, html, text, attachments=[]}={}) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD,
        },
    });

    const info = await transporter.sendMail({
        from: `"TODO" <${from}>`,
        to,
        cc,
        bcc,
        subject,
        text,
        html,
        attachments,
    });
}