require('dotenv').config();
const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');

const app = express();
const PORT = process.env.PORT || 3000;
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS) || 12;
const SESSION_SECRET = process.env.SESSION_SECRET || 'fallback-secret-change-immediately';
const DB_PATH = process.env.DB_PATH || './admin_panel.db';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Security middleware
if (process.env.HELMET_ENABLED !== 'false') {
    app.use(helmet({
        contentSecurityPolicy: {
            directives: {
                defaultSrc: ["'self'"],
                styleSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
                scriptSrc: ["'self'", "'unsafe-inline'"],
                imgSrc: ["'self'", "data:", "https:"],
                fontSrc: ["'self'", "https://cdnjs.cloudflare.com"]
            }
        }
    }));
}

// Rate limiting
const generalLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: { error: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false
});

const loginLimiter = rateLimit({
    windowMs: parseInt(process.env.LOGIN_RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.LOGIN_RATE_LIMIT_MAX_ATTEMPTS) || 5,
    message: { error: 'Too many login attempts, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true
});

app.use(generalLimiter);

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS ? 
    process.env.ALLOWED_ORIGINS.split(',') : 
    ['http://localhost:3000', 'http://localhost:8000'];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

// Body parsing middleware with size limits
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));

// Static file serving with security
app.use(express.static(path.join(__dirname, 'public'), {
    dotfiles: 'deny',
    index: false
}));

// Serve main website files from root directory
app.use(express.static(__dirname, {
    dotfiles: 'deny',
    index: 'index.html'
}));

// Admin static files - protected
app.use('/admin', (req, res, next) => {
    // Allow access to login.html without authentication
    if (req.path === '/login.html' || req.path === '/') {
        return next();
    }
    // For all other admin files, require authentication
    if (!req.session || !req.session.userId) {
        return res.redirect('/admin');
    }
    next();
}, express.static(path.join(__dirname, 'admin'), {
    dotfiles: 'deny'
}));

// Enhanced session configuration
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    name: 'adminSessionId', // Custom session name
    cookie: {
        secure: NODE_ENV === 'production', // HTTPS only in production
        httpOnly: true, // Prevent XSS
        maxAge: parseInt(process.env.SESSION_MAX_AGE) || 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'strict' // CSRF protection
    },
    rolling: true // Reset expiration on activity
}));

// Database initialization with enhanced error handling
const db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        process.exit(1);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

// Database error handling
db.on('error', (err) => {
    console.error('Database error:', err);
});

// Initialize database tables
function initializeDatabase() {
    // Create users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Create prompt_templates table
    db.run(`CREATE TABLE IF NOT EXISTS prompt_templates (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT NOT NULL,
        subcategory TEXT,
        purpose TEXT NOT NULL,
        template_text TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Add subcategory column if it doesn't exist (migration)
    db.run(`ALTER TABLE prompt_templates ADD COLUMN subcategory TEXT`, (err) => {
        if (err && !err.message.includes('duplicate column name')) {
            console.error('Error adding subcategory column:', err.message);
        }
    });

    // Create default admin user if not exists
    const defaultUsername = process.env.DEFAULT_ADMIN_USERNAME || 'admin';
    const defaultPassword = process.env.DEFAULT_ADMIN_PASSWORD || 'SecureAdminPass2024!';
    
    bcrypt.hash(defaultPassword, BCRYPT_ROUNDS, (err, hash) => {
        if (err) {
            console.error('Error hashing password:', err);
            return;
        }
        
        db.run(`INSERT OR IGNORE INTO users (username, password) VALUES (?, ?)`, 
            [defaultUsername, hash], (err) => {
                if (err) {
                    console.error('Error creating default user:', err);
                } else {
                    console.log(`Default admin user created (username: ${defaultUsername})`);
                    if (NODE_ENV === 'development') {
                        console.log(`Default password: ${defaultPassword}`);
                        console.log('IMPORTANT: Change the default password immediately!');
                    }
                }
            });
    });
}

// Enhanced authentication middleware
function requireAuth(req, res, next) {
    if (req.session && req.session.userId) {
        // Verify user still exists in database
        db.get('SELECT id FROM users WHERE id = ?', [req.session.userId], (err, user) => {
            if (err) {
                console.error('Auth verification error:', err);
                return res.status(500).json({ error: 'Authentication verification failed' });
            }
            if (!user) {
                req.session.destroy();
                return res.status(401).json({ error: 'Invalid session' });
            }
            next();
        });
    } else {
        res.status(401).json({ error: 'Authentication required' });
    }
}

// Input sanitization helper
function sanitizeInput(input) {
    if (typeof input !== 'string') return input;
    return input.trim().replace(/[<>"'&]/g, function(match) {
        const escapeMap = {
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#x27;',
            '&': '&amp;'
        };
        return escapeMap[match];
    });
}

// Validation middleware
const validateLogin = [
    body('username')
        .isLength({ min: 3, max: 50 })
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username must be 3-50 characters and contain only letters, numbers, and underscores'),
    body('password')
        .isLength({ min: 8, max: 128 })
        .withMessage('Password must be 8-128 characters long')
];

const validateTemplate = [
    body('category')
        .isLength({ min: 1, max: 100 })
        .matches(/^[a-zA-Z0-9\s\-_]+$/)
        .withMessage('Category must be 1-100 characters and contain only letters, numbers, spaces, hyphens, and underscores'),
    body('subcategory')
        .optional()
        .isLength({ max: 100 })
        .matches(/^[a-zA-Z0-9\s\-_]*$/)
        .withMessage('Subcategory must be max 100 characters and contain only letters, numbers, spaces, hyphens, and underscores'),
    body('purpose')
        .isLength({ min: 1, max: 500 })
        .withMessage('Purpose must be 1-500 characters long'),
    body('template_text')
        .isLength({ min: 1, max: 10000 })
        .withMessage('Template text must be 1-10000 characters long')
];

// Routes

// Serve admin panel login page
app.get('/admin', (req, res) => {
    if (req.session && req.session.userId) {
        res.sendFile(path.join(__dirname, 'admin', 'dashboard.html'));
    } else {
        res.sendFile(path.join(__dirname, 'admin', 'login.html'));
    }
});

// Enhanced login endpoint with validation and rate limiting
app.post('/admin/login', loginLimiter, validateLogin, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            error: 'Invalid input', 
            details: errors.array().map(err => err.msg)
        });
    }
    
    const { username, password } = req.body;
    const sanitizedUsername = sanitizeInput(username);
    
    db.get('SELECT * FROM users WHERE username = ?', [sanitizedUsername], (err, user) => {
        if (err) {
            console.error('Login database error:', err);
            return res.status(500).json({ error: 'Authentication service unavailable' });
        }
        
        if (!user) {
            // Simulate password check to prevent timing attacks
            bcrypt.compare('dummy', '$2b$12$dummy.hash.to.prevent.timing.attacks', () => {
                return res.status(401).json({ error: 'Invalid credentials' });
            });
            return;
        }
        
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) {
                console.error('Password comparison error:', err);
                return res.status(500).json({ error: 'Authentication error' });
            }
            
            if (isMatch) {
                // Regenerate session ID to prevent session fixation
                req.session.regenerate((err) => {
                    if (err) {
                        console.error('Session regeneration error:', err);
                        return res.status(500).json({ error: 'Login failed' });
                    }
                    
                    req.session.userId = user.id;
                    req.session.username = user.username;
                    req.session.loginTime = new Date().toISOString();
                    
                    res.json({ 
                        success: true, 
                        message: 'Login successful',
                        user: {
                            id: user.id,
                            username: user.username
                        }
                    });
                });
            } else {
                res.status(401).json({ error: 'Invalid credentials' });
            }
        });
    });
});

// Logout endpoint
app.post('/admin/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ error: 'Logout failed' });
        }
        res.json({ success: true, message: 'Logout successful' });
    });
});

// Dashboard data endpoint
app.get('/admin/api/dashboard', requireAuth, (req, res) => {
    db.get('SELECT COUNT(*) as total_templates FROM prompt_templates', (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        db.all('SELECT DISTINCT category FROM prompt_templates', (err, categories) => {
            if (err) {
                return res.status(500).json({ error: 'Database error' });
            }
            
            res.json({
                totalTemplates: result.total_templates,
                categories: categories.map(cat => cat.category)
            });
        });
    });
});

// Get all templates
app.get('/admin/api/templates', requireAuth, (req, res) => {
    db.all('SELECT * FROM prompt_templates ORDER BY created_at DESC', (err, templates) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(templates);
    });
});

// Add new template with validation
app.post('/admin/api/templates', requireAuth, validateTemplate, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            error: 'Invalid input', 
            details: errors.array().map(err => err.msg)
        });
    }
    
    const { category, subcategory, purpose, template_text } = req.body;
    
    // Sanitize inputs
    const sanitizedData = {
        category: sanitizeInput(category),
        subcategory: subcategory ? sanitizeInput(subcategory) : null,
        purpose: sanitizeInput(purpose),
        template_text: sanitizeInput(template_text)
    };
    
    db.run('INSERT INTO prompt_templates (category, subcategory, purpose, template_text) VALUES (?, ?, ?, ?)',
        [sanitizedData.category, sanitizedData.subcategory, sanitizedData.purpose, sanitizedData.template_text], 
        function(err) {
            if (err) {
                console.error('Template creation error:', err);
                return res.status(500).json({ error: 'Failed to create template' });
            }
            res.json({ success: true, id: this.lastID, message: 'Template added successfully' });
        });
});

// Update template with validation
app.put('/admin/api/templates/:id', requireAuth, validateTemplate, (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ 
            error: 'Invalid input', 
            details: errors.array().map(err => err.msg)
        });
    }
    
    const { id } = req.params;
    const templateId = parseInt(id);
    
    if (!templateId || templateId <= 0) {
        return res.status(400).json({ error: 'Invalid template ID' });
    }
    
    const { category, subcategory, purpose, template_text } = req.body;
    
    // Sanitize inputs
    const sanitizedData = {
        category: sanitizeInput(category),
        subcategory: subcategory ? sanitizeInput(subcategory) : null,
        purpose: sanitizeInput(purpose),
        template_text: sanitizeInput(template_text)
    };
    
    db.run('UPDATE prompt_templates SET category = ?, subcategory = ?, purpose = ?, template_text = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [sanitizedData.category, sanitizedData.subcategory, sanitizedData.purpose, sanitizedData.template_text, templateId], 
        function(err) {
            if (err) {
                console.error('Template update error:', err);
                return res.status(500).json({ error: 'Failed to update template' });
            }
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Template not found' });
            }
            res.json({ success: true, message: 'Template updated successfully' });
        });
});

// Delete template with validation
app.delete('/admin/api/templates/:id', requireAuth, (req, res) => {
    const { id } = req.params;
    const templateId = parseInt(id);
    
    if (!templateId || templateId <= 0) {
        return res.status(400).json({ error: 'Invalid template ID' });
    }
    
    db.run('DELETE FROM prompt_templates WHERE id = ?', [templateId], function(err) {
        if (err) {
            console.error('Template deletion error:', err);
            return res.status(500).json({ error: 'Failed to delete template' });
        }
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Template not found' });
        }
        res.json({ success: true, message: 'Template deleted successfully' });
    });
});

// Get distinct categories
app.get('/admin/api/categories', requireAuth, (req, res) => {
    db.all('SELECT DISTINCT category FROM prompt_templates ORDER BY category', (err, categories) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        res.json(categories.map(cat => cat.category));
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Admin panel server running on http://localhost:${PORT}`);
    console.log(`Access admin panel at: http://localhost:${PORT}/admin`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});