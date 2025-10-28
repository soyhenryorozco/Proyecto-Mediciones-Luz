import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as mqtt from 'mqtt';
import { ConsumptionService } from '../consumption/consumption.service';
import { THDService } from '../consumption/thd.service';

@Injectable()
export class MqttService implements OnModuleInit {
  private client: mqtt.MqttClient;
  private readonly logger = new Logger(MqttService.name);

  constructor(
    private configService: ConfigService,
    private consumptionService: ConsumptionService,
    private thdService: THDService,
  ) {}

  async onModuleInit() {
    await this.connect();
  }

  async connect() {
    const brokerUrl = this.configService.get('MQTT_BROKER_URL', 'mqtt://localhost:1883');
    const clientId = this.configService.get('MQTT_CLIENT_ID', 'medidores-backend');
    const username = this.configService.get('MQTT_USERNAME');
    const password = this.configService.get('MQTT_PASSWORD');

    const options: mqtt.IClientOptions = {
      clientId,
      clean: true,
      reconnectPeriod: 5000,
    };

    if (username) {
      options.username = username;
    }

    if (password) {
      options.password = password;
    }

    try {
      this.client = mqtt.connect(brokerUrl, options);

      this.client.on('connect', () => {
        this.logger.log('✅ Conectado al broker MQTT');
        this.subscribeToTopics();
      });

      this.client.on('error', (error) => {
        this.logger.error('❌ Error en conexión MQTT:', error);
      });

      this.client.on('offline', () => {
        this.logger.warn('⚠️ Cliente MQTT offline');
      });

      this.client.on('reconnect', () => {
        this.logger.log('🔄 Reconectando al broker MQTT...');
      });

      this.client.on('message', (topic, message) => {
        this.handleMessage(topic, message);
      });
    } catch (error) {
      this.logger.error('Error al conectar con MQTT:', error);
    }
  }

  private subscribeToTopics() {
    // Suscribirse a tópicos de medidores
    const topics = [
      'medidores/+/monofasico',
      'medidores/+/trifasico',
      'medidores/+/thd',
      'medidores/+/status',
    ];

    topics.forEach((topic) => {
      this.client.subscribe(topic, (err) => {
        if (err) {
          this.logger.error(`Error al suscribirse a ${topic}:`, err);
        } else {
          this.logger.log(`📡 Suscrito a: ${topic}`);
        }
      });
    });
  }

  private async handleMessage(topic: string, message: Buffer) {
    try {
      const payload = JSON.parse(message.toString());
      this.logger.log(`📨 Mensaje recibido en ${topic}:`, payload);

      // Determinar el tipo de mensaje
      if (topic.includes('monofasico')) {
        await this.handleMonofasicoData(payload);
      } else if (topic.includes('trifasico')) {
        await this.handleTrifasicoData(payload);
      } else if (topic.includes('thd')) {
        await this.handleTHDData(payload);
      } else if (topic.includes('status')) {
        this.logger.log(`Estado del medidor: ${payload}`);
      }
    } catch (error) {
      this.logger.error('Error al procesar mensaje MQTT:', error);
    }
  }

  private async handleTHDData(data: any) {
    try {
      const thdData = {
        locationId: data.locationId,
        thdVoltageL1: data.thdVoltageL1,
        thdVoltageL2: data.thdVoltageL2,
        thdVoltageL3: data.thdVoltageL3,
        thdCurrentL1: data.thdCurrentL1,
        thdCurrentL2: data.thdCurrentL2,
        thdCurrentL3: data.thdCurrentL3,
        thdVoltage: data.thdVoltage,
        thdCurrent: data.thdCurrent,
        timestamp: data.timestamp || new Date().toISOString(),
        source: 'mqtt',
      };

      await this.thdService.create(thdData);
      this.logger.log('✅ Datos THD guardados');
    } catch (error) {
      this.logger.error('Error al guardar datos THD:', error);
    }
  }

  private async handleMonofasicoData(data: any) {
    try {
      const consumptionData = {
        locationId: data.locationId,
        voltage: data.voltage,
        current: data.current,
        power: data.power,
        energy: data.energy,
        powerFactor: data.powerFactor,
        source: 'mqtt',
      };

      await this.consumptionService.create(consumptionData);
      this.logger.log('✅ Datos monofásicos guardados');
    } catch (error) {
      this.logger.error('Error al guardar datos monofásicos:', error);
    }
  }

  private async handleTrifasicoData(data: any) {
    try {
      const consumptionData = {
        locationId: data.locationId,
        voltageL1: data.voltageL1,
        voltageL2: data.voltageL2,
        voltageL3: data.voltageL3,
        currentL1: data.currentL1,
        currentL2: data.currentL2,
        currentL3: data.currentL3,
        powerL1: data.powerL1,
        powerL2: data.powerL2,
        powerL3: data.powerL3,
        totalPower: data.totalPower,
        frequency: data.frequency,
        source: 'mqtt',
      };

      await this.consumptionService.create(consumptionData);
      this.logger.log('✅ Datos trifásicos guardados');
    } catch (error) {
      this.logger.error('Error al guardar datos trifásicos:', error);
    }
  }

  // Método para publicar mensajes (útil para pruebas)
  async publish(topic: string, message: any): Promise<void> {
    return new Promise((resolve, reject) => {
      const payload = JSON.stringify(message);
      this.client.publish(topic, payload, (error) => {
        if (error) {
          this.logger.error(`Error al publicar en ${topic}:`, error);
          reject(error);
        } else {
          this.logger.log(`✅ Mensaje publicado en ${topic}`);
          resolve();
        }
      });
    });
  }

  async disconnect() {
    if (this.client) {
      await this.client.endAsync();
      this.logger.log('Desconectado del broker MQTT');
    }
  }
}


