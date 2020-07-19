const Discord = require('discord.js');

exports.run = async (client, message, args) => {
    const exampleEmbed = new Discord.RichEmbed()
    .setColor('#FF0000')
    .setDescription(` <a:ccxyz:733732018206277663> **CONTAS EM APP'S** <a:ccxyz:733732018206277663>
    **Caso for comprar chame o <@265973955645407235> ou <@290614792895332353>**

    🔴 NETFLIX
     > 1 Tela - R$ 2,00 | 2 Telas - R$ 4,00 | 4 Telas - R$ 6,00

    📡 NORDVPN
     > R$ 0,50, 1 Mês | 1 mês de garantia

    📼 Chunchyroll 
     > R$ 1,00 1 Mês | 1 mês de garantia
    
` )
    .setFooter('INFINITY', client.user.avatarURL).setTimestamp();
    message.member.send(exampleEmbed);
    message.delete();
}