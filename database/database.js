const { Sequelize } = require("sequelize");


const connection = new Sequelize('api_node', 'ducilio', '#Marcilio2008#', {
  host: 'localhost',
  dialect: 'mysql' /* one of 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql' | 'db2' | 'snowflake' | 'oracle' */
});

module.exports = connection