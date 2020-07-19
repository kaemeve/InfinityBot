const Discord = require("discord.js"); //baixar a lib
const client = new Discord.Client(); 
const config = require("./config.json"); 



let status = [

  {name: 'amor ao KMV 💞', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Bem-vindo ao INFINITY 👋', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Atualizando nossos BUYPASS🌐', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Melhores preços de Cheats✨', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Quer ser postador de CFG?', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Cansado de tomar ban? Compre nossos cheats', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'OT,MEMESENSE,AINWARE,INIURIA,RAINBOW', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Quantidades que tomei ban: 19X', type: 'STREAMING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Counter-Strike Global Offensive', type: 'PLAYING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Cheats free para todos vocês', type: 'PLAYING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'Choro dos lixos, 1, 1, 1, 1', type: 'LISTENING', url: 'https://www.twitch.tv/kamaypro'},
  {name: 'hvh contra free users 🍀', type: 'PLAYING', url: 'https://www.twitch.tv/kamaypro'},
 //Exemplo{name: 'msg4', type: 'STREAMING', url: 'https://twitch.tv/kamaylindo'}, 
 
];

//STREAMING = TRANSMITINDO
//LISTENING = OUVINDO
//PLAYING = JOGANDO
//WATCHING = ASSISTINDO

client.on('ready', () => {
  console.log('Status carregado!');
  console.log(`Com ${client.users.size} usuários, em ${client.channels.size} canais, em ${client.guilds.size} servidores.`);
  console.log('DEV: @! TDF | KAMAY#5139 ');

  function setStatus() {
      let randomStatus = status[Math.floor(Math.random() * status.length)];
      client.user.setPresence({game: randomStatus});
  }

  setStatus();
  setInterval(() => setStatus(), 5000); //{1000/1s}\{10000/10s}\{100000/1m}
});


client.on('guildMemberAdd', member => {
  if (member.guild.id !== "718979643817853048") return;
  let avatar = member.user.avatarURL
  let embed = new Discord.RichEmbed()
      .setColor('#FF0000')
      .setThumbnail(avatar)
    .setTitle(`**${member.user.username} Bem-vindo(a)!**`)
    .setDescription(`Olá ${member.user.username}, Seja bem-vindo(a) a **𝘐𝘕𝘍𝘐𝘕𝘐𝘛𝘠**, aqui temos várias variedades de cheatos para jogos, bom proveito. ` + "`(Não use hack 🤣)`")
    .setThumbnail(member.user.displayAvatarURL)
    .addField('📦Produtos:', '`Vendemos nitro, Cheats e Contas em APPS.`', true)
    .setFooter(`𝘐𝘕𝘍𝘐𝘕𝘐𝘛𝘠 ${member.guild.memberCount} usuários - © Todos os direitos reservados.`)
      .setTimestamp()
      client.channels.get('718979643939487783').send(embed)

})


client.on("message", async message => {

  let command = message.content.split(" ")[0];
  command = command.slice(config.prefix.length);
  
  let args = message.content.split(" ").slice(1);
  // The list of if/else is replaced with those simple 2 lines:
 
  try {
    let commandFile = require(`./commands/${command}.js`);
    commandFile.run(client, message, args);
  } catch (err) {
    console.error(err);
  }
    
  
    //commando say
    if(command === "say") {
      const sayMessage = args.join(" ");
      message.delete().catch(O_o=>{}); 
      message.channel.send(sayMessage);
    }

});



client.login(config.token);