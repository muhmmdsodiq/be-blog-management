import * as fs from 'fs';
import * as path from 'path';

export class FileTransport {
  private logPath = path.join(process.cwd(), 'logs');

  constructor() {
    if (!fs.existsSync(this.logPath)) {
      fs.mkdirSync(this.logPath);
    }
  }

  write(filename: string, content: string) {
    const file = path.join(this.logPath, filename);

    fs.appendFileSync(file, content + '\n', {
      encoding: 'utf8',
    });
  }
}
