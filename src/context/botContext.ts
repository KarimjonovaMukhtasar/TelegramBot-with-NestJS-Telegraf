import { Context } from "telegraf"

interface SessionContext {
    /*
    name
    age
    phone
    region(inline-keyboard
    district -> tanlangan viloyatga tegishlilarini chiqarsin
    obuna so'rash shart kamida 2 ta kanal
    bazaga yozamiz prisma
    */
    step?: "check_subscription" |"ask_name" | "ask_phone" | "registered" | "ask_region" | "ask_district" 
    name?: string,
    phone?: string,
    region?: string,
    district?: string
}

export class BotContext extends Context{
        session: SessionContext
}