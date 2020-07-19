
const Discord = require('discord.js');

module.exports.run = (client, message, args) => {
	    if (message.author.id !== "265973955645407235") 
    if(!message.member.hasPermissions("ADMINISTRATOR")) return message.reply("😕 | Opsss BB você não tem permissão!")
            message.delete('')
              let reason = args.slice(0).join(' ');
          if (reason.length < 1) return message.reply('Use !anunciar (Oque deseja anunciar!)');
          message.channel.send(':white_check_mark: Anunciado com sucesso!')
          message.channel.send(``)
              var embed = new Discord.RichEmbed()
              .setTitle(' ')
              .setDescription(args.join(" "))        
               message.guild.members.map(users=>users.send(embed));
      };
    
      module.exports.help = {
        name: "anunciarall",
        usage: ``,
        information: ""
      }