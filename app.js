
require('dotenv').config();

const express = require('express');
const db = require('./app_server/db');
const path = require('path');
const { engine } = require('express-handlebars');
const passport = require('passport');

// Load Passport authentication strategy
require('./app_api/config/passport');

const app = express();

// Configure Handlebars
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'layout',
    layoutsDir: path.join(__dirname, 'app_server', 'views', 'layouts'),
    partialsDir: path.join(__dirname, 'app_server', 'views', 'partials')
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'app_server', 'views'));

// Serve static website files
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Passport
app.use(passport.initialize());

// Parse incoming requests
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Register existing trip API routes
app.use('/api', require('./app_api/routes/trips'));

// Register authentication API routes
app.use('/api', require('./app_api/routes/index'));

// Register website routes
app.use('/', require('./app_server/routes/index'));
app.use('/', require('./app_server/routes/trvl'));

// Catch unauthorized errors
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: err.name + ': ' + err.message
        });
    }

    next(err);
});

// Connect to MongoDB
db.connect();

// Start server
const port = 3000;

app.listen(port, () => {
    console.log(`Travlr Getaways app listening at http://localhost:${port}`);
});
