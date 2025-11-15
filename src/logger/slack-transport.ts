import axios from 'axios';

export class SlackTransport {
  private webhook: string;

  constructor(webhookUrl: string) {
    this.webhook = webhookUrl;
  }

  async send(message: string, meta?: any) {
    if (!this.webhook) return;

    try {
      await axios.post(this.webhook, {
        text: `*ERROR DETECTED*\n\n*Message:* ${message}\n\n*Meta:* \`\`\`${JSON.stringify(
          meta,
          null,
          2,
        )}\`\`\``,
      });
    } catch (err) {
      console.error('Slack send error failed:', err.message);
    }
  }
}
