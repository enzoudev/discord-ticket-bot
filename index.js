import {
  Client,
  IntentsBitField,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Embed
} from "discord.js";

import * as dotenv from "dotenv"

import {ChannelType} from "discord.js"



dotenv.config()

const client = new Client({
    intents: [
        IntentsBitField.Flags.Guilds,
        IntentsBitField.Flags.GuildMembers,
        IntentsBitField.Flags.GuildMessages,
        IntentsBitField.Flags.MessageContent,

    ]
})

const CHANNEL_ID = "1462519248621666366";
const LOAD_ID = "1462541756997570692"
const ticketOpen = new Set();

async function pegarOuCriarCategoria(guild) {
    const NAME_CAT = "🎟️ Tickets"

    let category = guild.channels.cache.find(
        ch => ch.type === ChannelType.GuildCategory && ch.name === NAME_CAT
    )

    if(!category) {
        category = await guild.channels.create({
        name: NAME_CAT,
        type: ChannelType.GuildCategory,
    })
}

    return category

}


client.once('ready', async () => {
    const channel = await client.channels.fetch(CHANNEL_ID);

    if(!channel || !channel.isTextBased()) return;

    const embend = new EmbedBuilder()
    .setTitle("Central de Atendimento")
    .setDescription("Nossa equipe está sempre disposta a te ajudar em qualquer momento, basta selecionar abaixo o tipo de atendimento.")
    .addFields({
        name: "Observações",
        value: "**•** Por favor, tenha em mente que cada tipo de ticket é **específico para lidar com o assunto selecionado.**\n" +
                "**•** Evite abrir um ticket sem um motivo válido, isso pode resultar em punições."

    })
    .setColor("#214adb")
    .setImage("https://i.imgur.com/xYLC20V.png")

    const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId("pos_venda")
            .setLabel("🛒 Pós-venda")
            .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
            .setCustomId("troca_garantia")
            .setLabel("🔄 Troca / Garantia")
            .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
            .setCustomId("devolucoes")
            .setLabel("↪️ Devoluções")
            .setStyle(ButtonStyle.Danger)
    )

    await channel.send({
        embeds: [embend],
        components: [row],
    })

})




client.on('interactionCreate', async (interaction) => {





    if(interaction.isButton()) {

        const painelIds = ["pos_venda", "troca_garantia", "devolucoes"];
    if (!painelIds.includes(interaction.customId)) return;


        const guild = interaction.guild;
        const user = interaction.user;
        const category = await pegarOuCriarCategoria(guild)
    if(!ticketOpen.has(user.id)) {
        ticketOpen.add(user.id)
    if(interaction.customId === 'pos_venda') {
        
        const embed = embedTicket("Ticket de Pós-venda", "Seu chamado de atendimento foi criado. 💖\n \n" + "Agora é só aguardar que um dos nossos administradores vai responder em breve! \n" + "Enquanto isso, se quiser, pode adicionar mais detalhes sobre seu pedido ou dúvida — isso ajuda bastante a gente a te atender melhor!")
        const row = buttonTicket();

        await interaction.reply({
            content: "🛒 Você selecionou **Pós-venda**. Ticket aberto com sucesso!", ephemeral: true})

        const canal = await guild.channels.create({
            name: `ticket-${user.id}`,
            type: 0,
            parent: category.id,
            permissionOverwrites: [
                {
                    id:guild.id,
                    deny: ["ViewChannel"],
                },
                {
                    id: user.id,
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
                {
                    id: "1462541756997570692",
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
            ],
        })
        await canal.send({
            embeds: [embed],
            components: [row]
        })

        return
    }

    if(interaction.customId === 'troca_garantia') {
        const embed = embedTicket("Ticket de Troca/Garantia", "Seu chamado de atendimento foi criado. 💖\n \n" + "Agora é só aguardar que um dos nossos administradores vai responder em breve! \n" + "Enquanto isso, se quiser, pode adicionar mais detalhes sobre seu pedido ou dúvida — isso ajuda bastante a gente a te atender melhor!")
        const row = buttonTicket();


        await interaction.reply({
            content: "🔄 Você selecionou **Troca/Garantia**. Ticket aberto com sucesso!", ephemeral: true})

        const canal = await guild.channels.create({
            name: `ticket-${user.id}`,
            type: 0,
            parent: category.id,
            permissionOverwrites: [
                {
                    id:guild.id,
                    deny: ["ViewChannel"],
                },
                {
                    id: user.id,
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
                {
                    id: "1462541756997570692",
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
            ],
        })

        await canal.send({
            embeds: [embed],
            components: [row],
        })
        return
    }

    if(interaction.customId === 'devolucoes') {

        const embed = embedTicket("Ticket de devoluções", "Seu chamado de atendimento foi criado. 💖\n \n" + "Agora é só aguardar que um dos nossos administradores vai responder em breve! \n" + "Enquanto isso, se quiser, pode adicionar mais detalhes sobre seu pedido ou dúvida — isso ajuda bastante a gente a te atender melhor!")
        const row = buttonTicket();

        await interaction.reply({
            content: "↪️ Você selecionou **Devoluções**. Ticket aberto com sucesso!", ephemeral: true})

        const canal = await guild.channels.create({
            name: `ticket-${user.id}`,
            type: 0,
            parent: category.id,
            permissionOverwrites: [
                {
                    id:guild.id,
                    deny: ["ViewChannel"],
                },
                {
                    id: user.id,
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
                {
                    id: "1462541756997570692",
                    allow: ["ViewChannel", "SendMessages", "ReadMessageHistory"],
                },
            ],
        })

        await canal.send({
            embeds: [embed],
            components: [row],
        })
        return
    }
      
    

        
    } else {
            await interaction.deferReply({ephemeral: true})
            return interaction.editReply("No momento, você já tem um ticket aberto. Aguarde o ticket anterior ser resolvido.");
    }

}

})



// Embed do ticket
function embedTicket(title, description) {
    return new EmbedBuilder()
                .setTitle(title)
                .setDescription(description)
                .setColor("#214adb")
                .setThumbnail("https://i.imgur.com/SjFKGdy.png")

}


function buttonTicket(){
    return new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setCustomId('claim')
            .setLabel("🙋‍♂️ Reivindicar")
            .setStyle(ButtonStyle.Primary),

        new ButtonBuilder()
            .setCustomId('close')
            .setLabel("🔒 Fechar Ticket")
            .setStyle(ButtonStyle.Secondary),

        new ButtonBuilder()
            .setCustomId('delete')
            .setLabel("✖ Excluir Ticket")
            .setStyle(ButtonStyle.Danger)
    
    )
        
}

client.on('interactionCreate', async(interaction) =>{


    if (!interaction.isButton()) return;

    if (!interaction.channel.name.startsWith("ticket-")) return;
    
    const ID_client = interaction.channel.name.replace('ticket-', '')
    const message = interaction.message
    // const rowAntiga = message.components[0];

    const user = interaction.user
    const canal = interaction.channel
    const embedC = embedClaim(user)
    const embedF = embedClose(user)
    const embedOpn = embedOpen(user)
    const member = interaction.member
    const newButton = ticketFechado(message.components[0])
    const newButtonClose = ticketAberto(message.components[0])
    
if (interaction.customId === "claim") {
    if(member.roles.cache.has("1462541756997570692")) {

            await interaction.deferUpdate();
            await canal.send({
            embeds: [embedC]

            
        })
        return


    }  else {
            return interaction.reply({content: "❌ Sem permissão.", ephemeral: true})
            
    }
}

if (interaction.customId === "close") {
    if(member.roles.cache.has("1462541756997570692")) {

        await interaction.deferUpdate()

        await canal.send({embeds: [embedF] })
        await canal.permissionOverwrites.edit(interaction.guild.id, { ViewChannel: false, })
        await canal.permissionOverwrites.edit("1462541756997570692", { ViewChannel: true, })
        // await canal.permissionOverwrites.edit(interaction.guild.members.me, { ViewChannel: true, SendMessages: true })

        await message.edit({
            components: [new ActionRowBuilder().addComponents(newButton)]
        })
        

        
        return

    } else {
  
        return interaction.reply({content: "❌ Sem permissão.", ephemeral: true })
    }
}


if(interaction.customId === 'delete') {
    if(member.roles.cache.has("1462541756997570692")) {
        ticketOpen.delete(ID_client);
        await canal.delete()

    }
}

if(interaction.customId === 'open') {
    if(member.roles.cache.has('1462541756997570692')) {

        await interaction.deferUpdate()
        await canal.permissionOverwrites.edit(interaction.guild.id, {ViewChannel: true})

        await canal.send({
            embeds: [embedOpn]
        })

        await message.edit({
            components: [new ActionRowBuilder().addComponents(newButtonClose)]
        })
    } else {
        return interaction.reply({content: "❌ Sem permissão.", ephemeral: true })
    }
} 
})







// Embed Claim
    function embedClaim(user){
        return new EmbedBuilder()
            .setAuthor({
                name: "Ticket Resgatado!",
                iconURL: user.displayAvatarURL({size: 64})
            })
            .setDescription(`${user} Resgatou o Ticket`)
            
            .setColor("#214adb")
    }

    // Embed open
    function embedOpen(user) {
        return new EmbedBuilder()
            .setAuthor({
                name: "Ticket aberto",
                iconURL: user.displayAvatarURL({size: 64})
            })
            .setDescription(`${user} abriu o ticket com sucesso!`)

            .setColor("#214adb")
    }

// Função de fechar o ticket
    function embedClose(user) {
        return new EmbedBuilder()
            .setAuthor({
                name: "🔒 Ticket Fechado",
                iconURL: user.displayAvatarURL({size: 64})
            })
            .setDescription(`${user} fechou o ticket com sucesso!`)
            .setColor("#214adb")

    }



// função de abrir o ticket
function ticketAberto(rowAntiga) {
           return rowAntiga.components.map(btn => {
            if(btn.customId === 'open') {
                return ButtonBuilder.from(btn)
                .setCustomId("close")
                .setLabel("🔓 Fechar ticket")
                .setStyle(ButtonStyle.Secondary)
            }

            return ButtonBuilder.from(btn)
        })
  

}


function ticketFechado(rowAntiga) {
           return rowAntiga.components.map(btn => {
            if(btn.customId === 'close') {
                return ButtonBuilder.from(btn)
                .setCustomId("open")
                .setLabel("🔒 Abrir ticket")
                .setStyle(ButtonStyle.Success)
            }

            return ButtonBuilder.from(btn)
        })
  

}

    client.login(process.env.TOKEN)