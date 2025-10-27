import jwt from 'jsonwebtoken';

function verifySocket(socket, next) {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    // don't block connection on auth failure for demo; optional: reject
    next();
  }
}

export { verifySocket };
