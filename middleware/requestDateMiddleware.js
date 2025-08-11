// requestDateMiddleware.js
const requestDateMiddleware = (req, res, next) => {
  try {
    req.requestTimestamp = new Date().toISOString();
    next();
  } catch (error) {
    res.status(500).json({ message: "Error setting request timestamp", error: error.message });
  }
};

module.exports = requestDateMiddleware;
