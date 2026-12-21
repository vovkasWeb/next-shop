// eslint-disable-next-line @typescript-eslint/no-require-imports
require("dotenv").config();

const mongoUrl =
  process.env.DELIVERY_SHOP_DB_URI ??
  process.env.DELIVERY_SHOP_DB_UR ??
  "mongodb://127.0.0.1:27017";

const databaseName =
  process.env.DELIVERY_SHOP_DB_NAME?.trim() ?? "deliveryshop";

/** @type {import('migrate-mongo').config} */
const config = {
  mongodb: {
    url: mongoUrl,
    databaseName,
    options: {},
  },
  migrationsDir: "migrations",
  changelogCollectionName: "changelog",
  lockCollectionName: "changelog_lock",
  lockTtl: 0,
  migrationFileExtension: ".js",
  useFileHash: false,
  moduleSystem: "commonjs",
};

module.exports = config;