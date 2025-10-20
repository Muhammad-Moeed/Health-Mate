// Validation middleware for different routes

export const validateEvent = (req, res, next) => {
  const { title, description, date, location, category } = req.body;
  
  if (!title || !description || !date || !location || !category) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all required fields: title, description, date, location, category'
    });
  }

  // Validate date
  const eventDate = new Date(date);
  if (isNaN(eventDate.getTime())) {
    return res.status(400).json({
      success: false,
      message: 'Invalid date format'
    });
  }

  // Check if date is in the future
  if (eventDate <= new Date()) {
    return res.status(400).json({
      success: false,
      message: 'Event date must be in the future'
    });
  }

  // Validate category
  const validCategories = ['Technology', 'Business', 'Education', 'Entertainment', 'Sports', 'Other'];
  if (!validCategories.includes(category)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid category. Must be one of: ' + validCategories.join(', ')
    });
  }

  next();
};

export const validateUserUpdate = (req, res, next) => {
  const { name, email } = req.body;
  
  if (name && name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Name must be at least 2 characters long'
    });
  }

  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }
  }

  next();
};

export const validatePasswordChange = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  
  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both current and new password'
    });
  }

  if (newPassword.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 6 characters long'
    });
  }

  next();
};

export const validatePagination = (req, res, next) => {
  const { page, limit } = req.query;
  
  if (page && (isNaN(page) || page < 1)) {
    return res.status(400).json({
      success: false,
      message: 'Page must be a positive number'
    });
  }

  if (limit && (isNaN(limit) || limit < 1 || limit > 100)) {
    return res.status(400).json({
      success: false,
      message: 'Limit must be between 1 and 100'
    });
  }

  next();
}; 