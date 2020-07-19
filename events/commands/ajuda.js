const Discord = require("discord.js");

module.exports.run = async(client, message, args) => {

    message.delete('')

    var ajuda = new Discord.RichEmbed()

    .setTitle('🛠️ COMANDOS  ')    
    .addField(`💟 .global`, '\`Ira mandar para muitos servidores e para muitas pessoas novas 😊. (Entre no servidor da melz para ter acesso ao comando)\`')
    .addField(`🌷 .anunciar (SUA MENSAGEM)`, '\`O bot vai anunciar uma mensagem pra todos do servidor. (Ira divulgar apenas para membro do seu servidor.)\`')
    .addField(`📧 .convite`, '\`Convite para que adicionem ela em mais servidores.\`')
    .addField(`🎑 .divsv`, '\`A Melz vai fazer um merchandising dela mesma no chat.\`')
    .addField(`🐝 .botinfo`, '\`Vai mostrar informações muito legais sobre mim.\`')
    .addField(`📶 .ping`, '\`Para saber a latência do bot. (Ping médio do bot)\`')
    .setColor("#D9A9EF")
    .setFooter("Comando Requisitado por: " + message.author.username, message.author.avatarURL);

    message.channel.send(ajuda)
}