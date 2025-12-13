import { Module } from '@nestjs/common';
import {ConfigModule} from "@nestjs/config"
import {TelegrafModule} from "@maks1ms/nestjs-telegraf"
import { BotModule } from './bot/module.bot';
import { session } from 'telegraf';



@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TelegrafModule.forRoot({
        token: process.env.BOT_TOKEN as string,
        middlewares: [session()]
    }),
    BotModule
  ],
})
export class AppModule {}
