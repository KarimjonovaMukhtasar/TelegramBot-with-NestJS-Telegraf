import {Ctx, On, Start, Update} from "@maks1ms/nestjs-telegraf"
import {Context} from "telegraf"


@Update()
export class BotUpdate{
    @Start()
    onStart(@Ctx() ctx: Context){
        ctx.reply(`Welcome to our MINDFUL LEARNING bot, DEAR ${ctx.message?.from.first_name}`)
    }
   
    @On("text")
    onText(@Ctx() ctx: Context){
        ctx.telegram.sendMessage(ctx.message!.from.id, "JOIN OUR CHANNEL")
    }
}