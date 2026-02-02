class ApiError extends Error{
    constructor(statusCode, message,errors=[],stack){
super(message)
    this.message  = message
    this.statusCode = statusCode
    this.data = null
    this.errors = errors
    this.stack = stack
    this.success = false
    }
}
export {ApiError}