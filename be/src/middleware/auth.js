import jwt from 'jsonwebtoken';

const createToken = async (payload) => {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.jwt_exp,
  });
  return token;
};
const decodeToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

const Authentication=(req, res, next)=> {
  const token = req?.headers?.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).send({ message: "Please provide token or Unauthorized'" });
  }
  try {
    const decoded = decodeToken(token);
    req.userId = decoded.sub;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
}
export default { Authentication ,createToken, decodeToken};
