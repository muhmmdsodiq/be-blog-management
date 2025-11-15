import { Injectable } from '@nestjs/common';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { SlackTransport } from './slack-transport';
import { FileTransport } from './file-transport';

@Injectable()
export class AppLoggerService {
  private slack: SlackTransport;
  private file: FileTransport;

  constructor(
    @InjectPinoLogger(AppLoggerService.name)
    private readonly logger: PinoLogger,
  ) {
    this.slack = new SlackTransport(process.env.SLACK_WEBHOOK_URL || '');
    this.file = new FileTransport();
  }

  log(message: string, meta: any = {}) {
    this.logger.info({ meta }, message);
    this.file.write('app.log', `[INFO] ${message} | ${JSON.stringify(meta)}`);
  }

  debug(message: string, meta: any = {}) {
    this.logger.debug({ meta }, message);
    this.file.write(
      'debug.log',
      `[DEBUG] ${message} | ${JSON.stringify(meta)}`,
    );
  }

  warn(message: string, meta: any = {}) {
    this.logger.warn({ meta }, message);
    this.file.write('warn.log', `[WARN] ${message} | ${JSON.stringify(meta)}`);
  }

  async error(message: string, meta: any = {}) {
    this.logger.error({ meta }, message);

    // write to file
    this.file.write(
      'error.log',
      `[ERROR] ${message} | ${JSON.stringify(meta)}`,
    );

    // send to slack
    await this.slack.send(message, meta);
  }
}
