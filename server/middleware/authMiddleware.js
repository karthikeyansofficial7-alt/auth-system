import jwt from 'jsonwebtoken';

export const protect = async (req, res, next) => {
  let token;

  // Check for JWT token in Authorization header (format: Bearer <token>)
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract the token payload
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify the signature
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'portfolio_auth_secret_key_xyz123_change_me_in_production');

      // Attach user ID from the decoded payload to the request object
      req.userId = decoded.id;
      
      next();
    } catch (error) {
      console.error('JWT Verification Error:', error.message);
      
      // Separate expired token responses to let client refresh or clean session
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          message: 'Your session has expired. Please log in again.',
          error: 'token_expired',
        });
      }

      return res.status(401).json({
        message: 'Not authorized, invalid token security check.',
      });
    }
  }

  // If no token is provided in the headers
  if (!token) {
    return res.status(401).json({
      message: 'Not authorized, no authentication token provided.',
    });
  }
};
