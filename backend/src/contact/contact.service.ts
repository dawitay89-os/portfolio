import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { CreateMessageDto } from './dto/create-message.dto';
import * as nodemailer from 'nodemailer';

@Injectable()
export class ContactService {
  private transporter: nodemailer.Transporter;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST'),
      port: parseInt(this.configService.get('SMTP_PORT', '587')),
      secure: false,
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });
  }

  async create(dto: CreateMessageDto, ipAddress?: string) {
    const message = await this.prisma.contactMessage.create({
      data: { ...dto, ipAddress },
    });

    // Send email notification (non-blocking)
    this.sendNotificationEmail(message).catch(() => {});

    return { success: true, message: 'Message sent successfully' };
  }

  private async sendNotificationEmail(message: any) {
    const to = this.configService.get('NOTIFICATION_EMAIL');
    if (!to) return;

    await this.transporter.sendMail({
      from: `"Portfolio Contact" <${this.configService.get('SMTP_USER')}>`,
      to,
      subject: `New Contact: ${message.subject || 'Portfolio Message'} from ${message.name}`,
      html: `
        <h2>New Portfolio Contact Message</h2>
        <p><strong>From:</strong> ${message.name} (${message.email})</p>
        <p><strong>Subject:</strong> ${message.subject || 'N/A'}</p>
        <p><strong>Phone:</strong> ${message.phone || 'N/A'}</p>
        <p><strong>Message:</strong></p>
        <p>${message.message}</p>
        <hr/>
        <small>Sent at ${new Date().toISOString()}</small>
      `,
    });
  }

  findAll(status?: string) {
    return this.prisma.contactMessage.findMany({
      where: status ? { status: status as any } : {},
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const msg = await this.prisma.contactMessage.findUnique({ where: { id } });
    if (!msg) throw new NotFoundException('Message not found');
    return msg;
  }

  async updateStatus(id: string, status: string) {
    await this.findOne(id);
    return this.prisma.contactMessage.update({ where: { id }, data: { status: status as any } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.contactMessage.delete({ where: { id } });
  }

  async getStats() {
    const [total, unread, read] = await Promise.all([
      this.prisma.contactMessage.count(),
      this.prisma.contactMessage.count({ where: { status: 'UNREAD' } }),
      this.prisma.contactMessage.count({ where: { status: 'READ' } }),
    ]);
    return { total, unread, read };
  }
}
