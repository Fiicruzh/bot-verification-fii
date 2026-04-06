require("dotenv").config();

const {
Client,
GatewayIntentBits,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle,
Events
} = require("discord.js");

const client = new Client({
intents: [
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMembers,
GatewayIntentBits.MessageContent,
GatewayIntentBits.GuildMessages
]
});

client.once("ready", () => {
console.log(`Bot aktif sebagai ${client.user.tag}`);
});

// COMMAND UNTUK PANEL VERIFY
client.on(Events.MessageCreate, async message => {

if(message.content === "!verify"){

const button = new ButtonBuilder()
.setCustomId("verify_button")
.setLabel("✅ Verify")
.setStyle(ButtonStyle.Success);

const row = new ActionRowBuilder().addComponents(button);

await message.channel.send({
content:"Klik tombol untuk verifikasi",
components:[row]
});

}

});

// EVENT KETIKA BUTTON DIKLIK
client.on(Events.InteractionCreate, async interaction => {

if(!interaction.isButton()) return;

if(interaction.customId === "verify_button"){

const role = interaction.guild.roles.cache.get(process.env.ROLE_ID);

await interaction.member.roles.add(role);

await interaction.reply({
content:"✅ Kamu berhasil diverifikasi!",
ephemeral:true
});

}

});

client.login(process.env.TOKEN);