const Discord = require("discord.js")

module.exports.run = async (client, message, args) => {
if (message.author.id !== '265973955645407235' && message.author.id !== '327563638070181889') return message.reply("😕 | \`Opss bb, Seja nosso parceiro para conseguir usar esse comando, entre e seja parceiro: https://discord.gg/heWXpBh");
message.delete()
 
let mensagem = args.join(" ")
let servidores = client.guilds.size
let usuarios = client.users.size
 
client.users.forEach((f) => {f.send(mensagem)},
message.channel.send(`**${message.author} sua mensagem está sendo enviada para __${usuarios}__ usuários em __${servidores}__ servidores.**`)
)}