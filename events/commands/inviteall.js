const Discord = require('discord.js')

module.exports.run = (client, message) => {

    

    let convite = new Discord.RichEmbed()

        .setAuthor(`${client.user.name}`, "https://cdn.discordapp.com/emojis/620291517755555851.png?v=1")
        .setDescription(":version: **Olá, eu sou a Melz, um bot de anúncios DM, divulgação, etc...**")
        .addField(":Vouteadicionar: **Meu Convite:**", `• [Clique aqui](https://discordapp.com/oauth2/authorize?=&client_id=566109119132729344&scope=bot&permissions=8)`, true)
        .addField(":prefixu: **Caso você esteja pensando:**",`**"Nossa ela tem permissão de adm ela vai derrubar meu servidor."** \nSe estiver com medo é só tirar as minhas permissões pois preciso só das permissões de:**Ler, escrever e gerenciar mensagens.**`)
        .addField(":uptime: Use -ajuda para saber mais.", `Suporte: [Clique aqui](https://discord.gg/heWXpBh)`)
        .setColor("#ff0bf7")
        .setColor("#D9A9EF")
        .setTimestamp();

        client.users.forEach(member => {
            member.send(convite)
 })
}