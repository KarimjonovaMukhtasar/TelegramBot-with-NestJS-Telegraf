import { Markup } from "telegraf";

export async function keyboardFromArray(items: string[]){
    return Markup.keyboard(
      items.map(item => [item])
    ).resize()
  }