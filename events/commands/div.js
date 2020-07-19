const Discord = require('discord.js');

exports.run = async (client, message, args) => {
  
  if (message.author.id !== '265973955645407235' && message.author.id !== '327563638070181889') return message.reply("😕 | \`Opss bb, sem perm para esse comando. </3");
  message.channel.send(`Estou sendo divulgada para ${client.users.size} Membros `)
  
    var div = new Discord.RichEmbed()

    .setTitle(' ღ 𝒜 𝐵𝑅𝒜𝐵𝒜 💖 ღ  ')
    .setDescription('❱🌟 Olá, eu sou a Melz, uma bot focada em divulgação global, estou aqui para te ajudar, qualquer coisa em seu servidor escreva .ajuda ou .botinfo')
    .addField('👥  Quantos membros você esta divulgando ?', `**Estou com mais de 3 MIL MEMBROS CONECTADOS**`)
    .addField('🌠  Me adicione em seu servidor!', `**[Convite](https://discordapp.com/oauth2/authorize?=&client_id=566109119132729344&scope=bot&permissions=8)**`)
    .addField('💫 Minhas informações:', `Para divulgar em seu servidor ultilze \`.anunciar [MSG]\`, após dar esse comando você espera que a mensagem chegarar para os membros. `)
    .addField("☹️ **Bobinho, caso você esteja pensando:**",`**"Nossa ela tem permissão de adm ela vai derrubar meu servidor."** \nSe estiver com medo é só tirar as minhas permissões pois preciso só das permissões de: **Ler, escrever e gerenciar mensagens.**`)
    .addField('🏡  Qualquer suporte eu estou na minha casa.', `**https://discord.gg/heWXpBh**`)
    .addField('🔇  Não gosta das minhas mensagens ?', `**💔Apenas me mute então, me desculpe sê não fui o suficiente para você.**`)
    .setImage('https://cdn.discordapp.com/attachments/648323830682746910/648393580292997141/ezgif-2-41c9414ed22d.gif') 
   .setColor("#D9A9EF")
   

    client.users.forEach(message => {
        message.send(div)
        
       })
     }