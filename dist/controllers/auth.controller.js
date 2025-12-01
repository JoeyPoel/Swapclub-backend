"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginAdminHandler = loginAdminHandler;
const auth_service_1 = require("../services/auth.service");
/**
 * @author Joris Mioulet
 * @param req request data
 * @param res response
 * @param next Function express uses to move from one middleware handler to the next, here it passes the error to the errorhandler
 * @returns
 */
async function loginAdminHandler(req, res, next) {
    try {
        //get email and password from the request body
        const { email, password } = req.body;
        //make sure we have both values
        if (!email || !password) {
            return res.status(400).json({ error: "Email and password are required" });
        }
        //make a rewuest to the auth service
        const result = await (0, auth_service_1.loginUser)({ email, password });
        res.json(result);
    }
    catch (err) {
        next(err);
    }
}
