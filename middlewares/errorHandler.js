const errorHandler = (err, req, res, next) => {
  console.error(err);
  if (err.name === "ValidationError") {
    return res.status(400).json({ msg: "Error de validación", errors: err.errors });
  }
  res.status(500).json({ msg: "Ocurrió un error en el servidor" });
};
export default errorHandler;
