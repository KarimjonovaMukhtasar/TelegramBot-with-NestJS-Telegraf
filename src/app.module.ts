import { Module } from '@nestjs/common';
import {ConfigModule} from "@nestjs/config"
import {TelegrafModule} from "@maks1ms/nestjs-telegraf"
import { BotModule } from './bot/module.bot';



@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TelegrafModule.forRoot({
        token: process.env.BOT_TOKEN as string
    }),
    BotModule
  ],
})
export class AppModule {}
