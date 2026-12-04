import prisma from "../../config/prisma.js";


export async function updateProfile(user_id, payload, db = prisma) {
    return await db.profile.update({
        where: {
            user_id
        }, data: {
            bio: payload.bio,
            birthday: payload.birthday,
            gender: payload.gender,
            phone: payload.phone
        }
    })
}