

import prisma from '../../config/prisma.js';
import { updateProfile } from './profile.repository.js';

export async function profileUpdateService(user_id, payload) {

    const updateData = await updateProfile(user_id, payload, prisma);

    if (!updateData) {
        return {
            success: false,
            message: "update operation failed"
        }
    }

    return {
        success: true,
        message: "update operation successfully done"
    }
}

export async function sendMessageService() {

}