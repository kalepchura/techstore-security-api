import { Sequelize } from "sequelize";

const sequelize = new Sequelize("techstore_db", "root", "", {
  host: "localhost",
  dialect: "mysql",
});

export default sequelize;