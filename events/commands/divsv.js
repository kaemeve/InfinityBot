const Discord = require("discord.js");

module.exports.run = async (client, message, args) => {
    
    message.delete('')

    var embed = new Discord.RichEmbed()
    
    .setAuthor(` Melz`, "https://cdn.discordapp.com/emojis/620291517755555851.png?v=1")
    .setDescription(" **Olá, eu sou a Melz, um bot de anúncios DM, divulgação, etc...**")
    .addField(" **Meu Convite:**", `• [Clique aqui](https://discordapp.com/oauth2/authorize?=&client_id=566109119132729344&scope=bot&permissions=8
        )`, true)
    .addField(" **Caso você esteja pensando:**",`**"Nossa ela tem permissão de adm ela vai derrubar meu servidor."** \nSe estiver com medo é só tirar as minhas permissões pois preciso só das permissões de:**Ler, escrever e gerenciar mensagens.**`)
    .addField('🏡  Qualquer suporte eu estou na minha casa.', `**https://discord.gg/heWXpBh**`)
    .addField('🔇  Não gosta das minhas mensagens ?', `**💔Apenas me mute então, me desculpe sê não fui o suficiente para você.**`)
    .setImage('https://cdn.discordapp.com/attachments/648323830682746910/648393580292997141/ezgif-2-41c9414ed22d.gif') 
    .setColor("#D9A9EF")
    
    .setTimestamp();

message.channel.send(embed)
message.channel.send("@everyone")
}