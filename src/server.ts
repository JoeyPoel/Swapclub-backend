import app from "./app";
import { PORT } from "./config/env";

app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
