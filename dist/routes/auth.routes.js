"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("../controllers/auth.controller");
const router = (0, express_1.Router)();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", auth_controller_1.loginAdminHandler);
exports.default = router;
