const path = require('path');
const express = require('express');

const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");

const app = express();

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views')); // Use absolute path

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Routes
app.use(storeRouter);
app.use("/host", hostRouter);

// Static files
app.use(express.static(path.join(rootDir, 'public')));

// 404 handler
app.use(errorsController.pageNotFound);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});