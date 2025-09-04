class LoggingMiddleware {
  constructor() {
    this.logs = [];
  }

  log(message, level = 'INFO', data = null) {
    const timestamp = new Date().toISOString();
    const logEntry = { timestamp, level, message, data };
    this.logs.push(logEntry);
    
    // In a real application, you would send this to a logging service
    // For this evaluation, we'll just store it in memory
    console.log(`[${timestamp}] [${level}] ${message}`, data || '');
  }

  info(message, data = null) {
    this.log(message, 'INFO', data);
  }

  warn(message, data = null) {
    this.log(message, 'WARN', data);
  }

  error(message, data = null) {
    this.log(message, 'ERROR', data);
  }

  getLogs() {
    return this.logs;
  }

  clearLogs() {
    this.logs = [];
  }
}

// Create a singleton instance
const loggingMiddleware = new LoggingMiddleware();
export default loggingMiddleware;