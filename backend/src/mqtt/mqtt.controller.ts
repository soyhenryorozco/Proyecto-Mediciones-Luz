import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { MqttService } from './mqtt.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

class PublishMessageDto {
  topic: string;
  message: any;
}

@ApiTags('MQTT')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('mqtt')
export class MqttController {
  constructor(private readonly mqttService: MqttService) {}

  @Post('publish')
  @ApiOperation({ summary: 'Publicar mensaje en tópico MQTT (para pruebas)' })
  async publish(@Body() publishMessageDto: PublishMessageDto) {
    await this.mqttService.publish(publishMessageDto.topic, publishMessageDto.message);
    return { success: true, message: 'Mensaje publicado' };
  }
}


