class ApiResponse {
  constructor(statusCode, message, data = null) {
    this.status = true;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }
}

module.exports = { ApiResponse };
