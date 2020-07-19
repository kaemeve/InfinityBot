const Discord = require('discord.js');

exports.run = async (client, message, args) => {
    const exampleEmbed = new Discord.RichEmbed()
    .setColor('#FF0000')
    .setDescription(` <a:gramaxyz:733732017329668297> **MINECRAFT PAGOS** <a:gramaxyz:733732017329668297>
    **Caso for comprar chame o <@265973955645407235> ou <@290614792895332353>**

    ● Conta de minecraft (ALT)
     > R$0,50 Por 2 contas ALTS

    ● Conta de minecraft (SFA)
     > R$1,00 Por 1 conta SFA

    ● Conta de minecraft (Full-Acesso)
     > R$36,90 Por 1 conta Full
 
` )
    .setFooter('INFINITY', client.user.avatarURL).setTimestamp();
    message.member.send(exampleEmbed);
    message.delete();
}