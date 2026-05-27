const format = (level, message) => {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
};

const logger = {
  info: (msg) => console.log(format('info', msg)),
  warn: (msg) => console.warn(format('warn', msg)),
  error: (msg) => console.error(format('error', msg)),
  debug: (msg) => {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(format('debug', msg));
    }
  },
};

module.exports = logger;
