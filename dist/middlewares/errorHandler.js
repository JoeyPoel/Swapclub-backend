"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
//@author Joris Mioulet
// @param err The error past to the handler
// @req request data
// @res Response
// @next function used by express
function errorHandler(err, req, res, next) {
    console.error(err);
    const status = err.status ?? 500;
    const message = err.message || "Internal server error";
    res.status(status).json({
        error: message,
    });
}
