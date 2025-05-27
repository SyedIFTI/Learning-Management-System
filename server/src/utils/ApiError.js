class ApiError extends Error{
    constructor(statusCode, errors=[] , message = "Something Went worng",statck){
super(message)
    this.message  = message
    this.statusCode = statusCode
    this.data = null
    this.errors = errors
    this.stack = statck
    this.success = false
    }
}
export {ApiError}