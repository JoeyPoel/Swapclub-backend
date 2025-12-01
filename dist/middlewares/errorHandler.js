"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
const AppError_1 = require("../errors/AppError");
//@author Joris Mioulet
// @param err The error past to the handler
// @req request data
// @res Response
// @next function used by express
function errorHandler(err, req, res, next) {
    console.error(err);
    if (err instanceof AppError_1.AppError) {
        return res.status(err.status).json({
            error: err.message,
        });
    }
    return res.status(500).json({
        error: "Internal server error",
    });
}
