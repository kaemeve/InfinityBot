const Discord = require('discord.js');

exports.run = async (client, message, args) => {
    const exampleEmbed = new Discord.RichEmbed()
    .setColor('#FF0000')
    .setDescription(` <a:csxyz:733732017472274514> **COUNTER STRIKE GO** <a:csxyz:733732017472274514>
    **Caso for comprar chame o <@265973955645407235> ou <@290614792895332353>**

    💥 Aimware.net (Legit/Semi-Rage/Rage)
     > 1 Mes: R$145,00 | 3 Meses: R$220,00 | 1 Ano: R$410,00 | Lifetime: R$640,00 

    🐛 Anomaly (RAGE PRIVATE)
     > 1 Mes: R$70,00 | Invite: R$160,00

    ☔ Eexomi.host (Rage)
     > 1 Mes: R$95,00

    🌋 Interium.ooo (Legit/Movimento)
     > 1 Mes: R$35,00

    🌷 Iniuria.us (Legit/Semi-Rage)
     > 1 Mes: R$120,00 | 3 Meses: R$175,00 | 6 Meses: R$295,00 | 1 Ano: R$395,00

    🌈 RainbowHook (Legit/Semi-Rage)
     > 1 Mes: R$60,00
     
    🌿 Memsense (Legit/Semi-Rage)
     > 2 Semanas: R$36,00 | 1 Mes: R$50,00 | Lifetime: R$360,00

    🌒 Midnight.im (Legit/Semi-Rage)
     > 14 Dias = R$23 | 1 Mês = R$40 | 6 Meses = R$140

    🍇 nixware.cc (Legit/Semi-Rage/Rage)
     > Estoque = On, só chamar o <@265973955645407235>
    
    🐞 Onetap.com (Legit/Semi-Rage/Rage)
     > 1 Mes: R$155,00 | 3 Meses: R$355,00
    
    💜 SPIRT  (Legit/Semi-Rage/Rage)
     > Estoque = On, só chamar o <@265973955645407235>
    
` )
    .setFooter('INFINITY', client.user.avatarURL).setTimestamp();
    message.member.send(exampleEmbed);
    message.delete();
}