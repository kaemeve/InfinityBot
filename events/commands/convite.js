const Discord = require("discord.js");

module.exports.run = async (client, message, args) => {

    var embed = new Discord.RichEmbed()

    .setTitle(' ')
    .setDescription(`
    ❱🌟 Quer me adicionar em seu servidor? 
    
    ❱ **Meu convite**:

    ❱📜 **[Convite](https://discordapp.com/oauth2/authorize?=&client_id=566109119132729344&scope=bot&permissions=8)**
    `)
    .setColor("#D9A9EF")
    .setFooter("Comando Requisitado por: " + message.author.username, message.author.avatarURL);

    
    message.channel.send(embed)
}