const verifyOwner = (req, res, next) => {
  if (req.resourceOwner !== req.user.email) {
    return res.status(403).send({ message: "Forbidden" });
  }
  next();
};

export default verifyOwner;
