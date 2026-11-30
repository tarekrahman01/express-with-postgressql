import { Router } from "express";

import { userController } from "./user.controller";

const router = Router();
// /api/v1/users/
router.post("/", userController.createUser);
router.get("/", userController.getAllUsers);
router.get("/:id", userController.getSingleUser);
router.get("/:id", userController.updateUser);
router.get("/:id", userController.deleteUser);

export const userRoute = router;
