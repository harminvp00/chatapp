
import { Router } from 'express';
// controllers 
import { profileUpdateController, sendMessageController } from "./profile.controllers.js"

// middlewares
import AuthMiddleware from "../../middlewares/AuthMiddleware.js";

const profileRouter = Router();

profileRouter
    .post('/send-message', AuthMiddleware, sendMessageController)
    .put('/update', AuthMiddleware, profileUpdateController);
    
export default profileRouter;