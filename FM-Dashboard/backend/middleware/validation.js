const { body } = require('express-validator');

// User validation rules
exports.validateRegister = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number')
];

exports.validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

// Account validation rules
exports.validateAccount = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Account name must be between 2 and 100 characters'),
  
  body('type')
    .isIn(['checking', 'savings', 'credit', 'investment', 'loan'])
    .withMessage('Invalid account type'),
  
  body('balance')
    .optional()
    .isNumeric()
    .withMessage('Balance must be a number'),
  
  body('accountNumber')
    .trim()
    .isLength({ min: 5, max: 20 })
    .withMessage('Account number must be between 5 and 20 characters'),
  
  body('bankName')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Bank name must be between 2 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters')
];

exports.validateAccountUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Account name must be between 2 and 100 characters'),
  
  body('type')
    .optional()
    .isIn(['checking', 'savings', 'credit', 'investment', 'loan'])
    .withMessage('Invalid account type'),
  
  body('balance')
    .optional()
    .isNumeric()
    .withMessage('Balance must be a number'),
  
  body('bankName')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Bank name must be between 2 and 100 characters'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description must not exceed 500 characters')
];

// Transaction validation rules
exports.validateTransaction = [
  body('amount')
    .isNumeric()
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  
  body('type')
    .isIn(['income', 'expense', 'transfer'])
    .withMessage('Invalid transaction type'),
  
  body('category')
    .isIn([
      'food', 'transportation', 'entertainment', 'utilities', 'healthcare',
      'shopping', 'education', 'travel', 'investment', 'salary', 'business',
      'freelance', 'rental', 'dividend', 'interest', 'other'
    ])
    .withMessage('Invalid category'),
  
  body('description')
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Description must be between 1 and 500 characters'),
  
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format'),
  
  body('account')
    .isMongoId()
    .withMessage('Invalid account ID'),
  
  body('toAccount')
    .optional()
    .isMongoId()
    .withMessage('Invalid destination account ID'),
  
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  
  body('tags.*')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Each tag must be between 1 and 50 characters')
];

exports.validateTransactionUpdate = [
  body('amount')
    .optional()
    .isNumeric()
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  
  body('type')
    .optional()
    .isIn(['income', 'expense', 'transfer'])
    .withMessage('Invalid transaction type'),
  
  body('category')
    .optional()
    .isIn([
      'food', 'transportation', 'entertainment', 'utilities', 'healthcare',
      'shopping', 'education', 'travel', 'investment', 'salary', 'business',
      'freelance', 'rental', 'dividend', 'interest', 'other'
    ])
    .withMessage('Invalid category'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ min: 1, max: 500 })
    .withMessage('Description must be between 1 and 500 characters'),
  
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Invalid date format'),
  
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  
  body('tags.*')
    .optional()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Each tag must be between 1 and 50 characters')
];

// User profile validation rules
exports.validateProfileUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
  
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  
  body('avatar')
    .optional()
    .isURL()
    .withMessage('Avatar must be a valid URL')
];

exports.validatePasswordChange = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
  
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('New password must contain at least one uppercase letter, one lowercase letter, and one number')
];