import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ReviewGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(ReviewGateway.name);

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
    
    // Allow clients to subscribe to specific job updates
    client.on('subscribeToJob', (jobId: string) => {
      this.logger.log(`Client ${client.id} subscribed to job: ${jobId}`);
      client.join(`job_${jobId}`);
    });
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  // Broadcast an event when a specific AI agent finishes its chunk
  broadcastAgentProgress(jobId: string, agentName: string, status: 'started' | 'completed' | 'failed') {
    this.server.to(`job_${jobId}`).emit('agentProgress', {
      agentName,
      status,
      timestamp: new Date().toISOString()
    });
  }
}
