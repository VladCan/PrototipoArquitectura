import type { Context } from 'hono';
import { downloadFileFromDrive } from '../../application/downloadFromDrive';

export const uploadFromDriveHandler = async (c: Context) => {
  try {
    const { driveUrl } = await c.req.json();
    const file = await downloadFileFromDrive(driveUrl);
    return c.json(file, 200);
  } catch (err) {
    return c.json({ message: (err as Error).message }, 400);
  }
};
