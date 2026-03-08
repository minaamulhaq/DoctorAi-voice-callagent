export const ApiResponse = (res, statusCode, success, message, data = {}) => {
    return res.status(statusCode).json({
        success,
        message,
        data,
    })
};
export const ApiErrorResponse = (res, statusCode, success, message, error = {}) => {
    return res.status(statusCode).json({
        success: false,
        message,
        error,
    })
}