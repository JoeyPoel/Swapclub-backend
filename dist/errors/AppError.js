"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternalServerError = exports.UnauthorizedError = exports.NotFoundError = exports.BadRequestError = exports.AppError = void 0;
/**
 * Centralized error classes used to throw typed HTTP errors.
 * The global errorHandler middleware converts these into clean JSON responses.
 * @author Rowen Zaal.
 */
class AppError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.AppError = AppError;
class BadRequestError extends AppError {
    constructor(message = "Bad request") {
        super(message, 400);
    }
}
exports.BadRequestError = BadRequestError;
class NotFoundError extends AppError {
    constructor(message = "Not found") {
        super(message, 404);
    }
}
exports.NotFoundError = NotFoundError;
class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(message, 401);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class InternalServerError extends AppError {
    constructor(message = "Internal server error") {
        super(message, 500);
    }
}
exports.InternalServerError = InternalServerError;
