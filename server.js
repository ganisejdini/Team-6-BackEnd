import 'dotenv/config';
import app from './app.js';
import { PORT } from './config/constants.js';

app.listen(PORT, () => {
  console.log(`PinStory backend running on http://localhost:${PORT}`);
  console.log(`API docs on http://localhost:${PORT}/api-docs`);
});
