const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

const env = require('./config/env');
const routes = require('./routes');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
const origins = env.cors.origin === '*'
  ? '*'
  : env.cors.origin.split(',').map((o) => o.trim()).filter(Boolean);
app.use(cors({ origin: origins, credentials: false }));
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (!env.isProduction) {
  app.use(morgan('dev'));
}

app.use('/api/v1', routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
