// middleware to validate request bodies against Zod schemas

const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    // Zod 4 exposes the problems as `issues` (`errors` was removed)
    const errors = (err.issues || []).map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return res.status(400).json({
      message: errors[0]?.message || "Validation error",
      errors,
    });
  }
};

module.exports = validate;
