import pkg from 'jsonwebtoken';
const { verify } = pkg;

export function protect(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token)
    return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
}

export function adminOnly(req, res, next) {
  if (req.user?.role !== 'admin')
    return res.status(403).json({ message: 'Admin access only' });

  next();
}
