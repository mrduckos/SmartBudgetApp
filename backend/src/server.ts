import app from "./app.js";
import "dotenv/config";

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

import { pool } from "./db/database.js";

pool.query("SELECT current_database()")
  .then((result) => {
    console.log(
      "Connected database:",
      result.rows[0].current_database
    );
  })
  .catch(console.error);