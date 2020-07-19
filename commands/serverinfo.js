const Discord = require("discord.js");

module.exports.run = async (client, message, args) => {

    let inline = true
    let resence = true

    function checkDays(date) {
        let now = new Date();
        let diff = now.getTime() - date.getTime();
        let days = Math.floor(diff / 86400000);
        return days + (days == 1 ? " dia" : " dias") + " atrás";
    };
    let verifLevels = ["Sem", "Baixo", "Médio", "(╯°□°）╯︵  ┻━┻", "┻━┻ミヽ(ಠ益ಠ)ノ彡┻━┻"];
    let region = {
        "brazil": ":flag_br: Brazil",
        "eu-central": ":flag_eu: Central Europe",
        "singapore": ":flag_sg: Singapore",
        "us-central": ":flag_us: U.S. Central",
        "sydney": ":flag_au: Sydney",
        "us-east": ":flag_us: U.S. East",
        "us-south": ":flag_us: U.S. South",
        "us-west": ":flag_us: U.S. West",
        "eu-west": ":flag_eu: Western Europe",
        "vip-us-east": ":flag_us: VIP U.S. East",
        "london": ":flag_gb: London",
        "amsterdam": ":flag_nl: Amsterdam",
        "hongkong": ":flag_hk: Hong Kong",
        "russia": ":flag_ru: Russia",
        "southafrica": ":flag_za:  South Africa"
    };
    const embed = new Discord.RichEmbed()
        .setAuthor(message.guild.name, message.guild.iconURL)
        .addField("💈Nome ", message.guild.name, false)
        .addField("💻ID", message.guild.id, true)
        .addField("👑Criador", `${message.guild.owner.user}`, true)
        .addField("🌎Região", region[message.guild.region], true)
        .addField("Membros | Pessoas | Bots", `👥${message.guild.members.size} | **🙋‍**${message.guild.members.filter(member => !member.user.bot).size} | 🤖${message.guild.members.filter(member => member.user.bot).size}`, true)
        .addField("💭Canais", message.guild.channels.size, true)
        //.addField("Roles", message.guild.roles.size, true)
        .addField("🗓️Criado em:", `${message.channel.guild.createdAt.toUTCString().substr(0, 16)} (${checkDays(message.channel.guild.createdAt)})`, true)
        .setThumbnail(message.guild.iconURL)
        .setColor("#FF0000")
        .setFooter('INFINITY', client.user.avatarURL).setTimestamp();
    message.channel.send({embed});
}

module.exports.help = {
  name:"serverinfo"
}