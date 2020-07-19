const Discord = require("discord.js");

module.exports.run = async (bot, message, args) => {
   
  message.delete('')

let bicon = bot.user.displayAvatarURL;
let botembed = new Discord.RichEmbed()
.setDescription(`Informacões da ${bot.user.username} \n\n\nVersão: 1.0`)
.setColor("0x36393e")
.setThumbnail(bicon)
.addField("📃 Nome do bot", bot.user.username)
.addField("💻 Servidores conectados agora:", bot.guilds.size)
.addField("👑 Criador:", "<@265973955645407235>")
.addField("💈 Prefixo:",".")
.addField("👤 Usuários conectados agora:", bot.users.size)
.addField('🏡  Qualquer suporte eu estou na minha casa.', `**https://discord.gg/heWXpBh**`)
    .setColor("#D9A9EF")
    .setFooter("Comando Requisitado por: " + message.author.username, message.author.avatarURL);

return message.channel.send(botembed);

}

module.exports.help = {
  name: "botinfo"
}