const sql = require("mssql/msnodesqlv8");
require("dotenv").config();

const config = {
  connectionString: `Driver={ODBC Driver 17 for SQL Server};
                     Server=${process.env.DB_SERVER};
                     Database=${process.env.DB_NAME};
                     Trusted_Connection=Yes;
                     TrustServerCertificate=Yes;`
};

const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log("✅ SQL Server Connected (Windows Auth)");
    return pool;
  })
  .catch(err => {
    console.error("❌ DB Connection Failed:", err);
    process.exit(1);
  });

module.exports = { sql, poolPromise };
