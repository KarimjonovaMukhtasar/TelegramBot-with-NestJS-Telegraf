import { Action, Ctx, Hears, On, Start, Update } from '@maks1ms/nestjs-telegraf';
import { BotContext } from 'src/context/botContext';
import { Context } from 'telegraf';
import { Markup } from 'telegraf';

import { REGIONS } from "../helpers/regions.data"
import { keyboardFromArray } from 'src/helpers/helper.function';

@Update()
export class BotUpdate {
  async checkChannel(ctx: Context, channelUrl: string):  Promise<boolean>{
    const userId = ctx.from?.id || ctx.update?.['callback_query']?.from?.id;
    if(!userId){
        return false
    }
    try{
        const member = await ctx.telegram.getChatMember(channelUrl, userId);
        return ['member', 'administrator', 'creator'].includes(member.status);
    } catch{
        return false
    }
  }

  @Start()
  async onStart(@Ctx() ctx: BotContext) {
    ctx.reply(
      `Welcome to our MINDFUL LEARNING bot, Dear ${ctx.message?.from.first_name}`,
    );
    const checkChannel1 = await this.checkChannel(ctx, '@Mindful_IELTS');
    const checkChannel2 = await this.checkChannel(ctx, '@towardSenior');
    if(checkChannel1 || checkChannel2){
        ctx.session.step ='ask_name'
        ctx.reply("WELCOME, ENTER YOUR FULLNAME")
        return 
    }
    ctx.reply(
        `TO USE THIS BOT FULLY, YOU HAVE TO SUBSCRIBE TO OUR CHANNELS, FIRST!`,
        {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: 'MINDFUL LEARNING',
                  url: 'https://t.me/Mindful_IELTS',
                },
              ],
              [{ text: 'PROGRAMMING', url: 'https://t.me/towardSenior' }],
              [
                {
                  text: 'CHECK SUBSCRIPTION!',
                  callback_data: 'check',
                },
              ],
            ],
          },
        },
      );
    }

  @Action('check')
  async subscriptionCheck(@Ctx() ctx: BotContext) {
    const channel1 = await this.checkChannel(ctx, '@Mindful_IELTS');
    const channel2 = await this.checkChannel(ctx, '@towardSenior');

    if (channel1 && channel2) {
      await ctx.answerCbQuery(
        'THANKS FOR SUBSCRIPTION, STAY TUNED NOT TO MISS THE LATEST POSTS!',
      );
      ctx.session.step = 'ask_name';
      await ctx.reply('ENTER YOUR NAME!');
      return 
    } 
    await ctx.answerCbQuery('FIRSTLY, SUBSCRIBE THE CHANNEL!');

  }

  @On('contact')
  async onContact(@Ctx() ctx: BotContext) {
    if (ctx.session.step == 'ask_phone') {
      const phone = ctx.message?.['contact'].phone_number;
      ctx.session.phone = phone;
      ctx.session.step = 'ask_region';
      await ctx.reply(
        'CHOOSE YOUR REGION:',
        await keyboardFromArray(Object.keys(REGIONS))
      )
    }
  }
@On('text')
  async onText(@Ctx() ctx: BotContext) {
    const text = ctx.message?.['text'];
    if (ctx.session.step == 'ask_name') {
      ctx.session.name = text;
      ctx.session.step = 'ask_phone';
      ctx.reply('ENTER YOUR PHONE NUMBER', {
        reply_markup: {
          keyboard: [[{ text: 'SENDING PHONE NUMBER', request_contact: true } ]],
          resize_keyboard: true,
          one_time_keyboard: true,
        },
      });
    }
  else if(ctx.session.step == 'ask_district'){
     if(!ctx.message) return;
     if(typeof ctx.message !== 'object') return
     if(!('text' in ctx.message)) return;
     const text = ctx.message.text
     const region = ctx.session.region!
     if(!REGIONS[region].includes(text)){
        ctx.reply('Please, choose a district from the keyboard')
        return
     }
     ctx.session.district = text
     ctx.session.step = 'registered'
     ctx.reply(`YOU HAVE SUCCESSFULLY REGISTERED NOW!\n\n NOW CHECK YOUR DETAILS:\n\n
        fullName:     ${ctx.session.name},\n
        phoneNumber:  ${ctx.session.phone}, \n
        region:       ${ctx.session.region},\n
        district:     ${ctx.session.district}\n`, 
      Markup.removeKeyboard()
     )
     return
  }
   else if(ctx.session.step == 'ask_region'){
     if(!ctx.message) return "WRONG";
     if(typeof ctx.message !== 'object') return "WRONG"
     if(!('text' in ctx.message)) return "WRONG";
     const text = ctx.message.text
       if(!REGIONS[text]){
        ctx.reply("Please, choose a region from the keyboard options")
        return 
      }
     ctx.session.region = text
     ctx.session.step = 'ask_district'
     ctx.reply(`CHOOSE YOUR DISTRICT NOW:`, 
      await keyboardFromArray(REGIONS[text])
     )
  }
}

}



