const validate = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    const message = parsed.error.issues?.[0]?.message || 'Invalid request data';
    return res.status(400).json({
      success: false,
      message,
    });
  }
  req.body = parsed.data;
  next();
};

export { validate };
