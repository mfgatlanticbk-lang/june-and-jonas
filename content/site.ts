import {
  proposalRoleDefinitions,
  proposalRoleIdAliases,
} from "@/content/proposal-roles"

export const siteConfig = {
  couple: {
    bride: "Mary June Fazon", //Noenyl Bryle M. Gonzaga
    brideNickname: "MJ", //Ltryl
    groom: "Jonas Don Castelo", //Ltryl B. Benitez
    groomNickname: "Jonas",
    monogram:"/monogram/themonogram.png" ,//Ltryl
    backgroundMusic:"/background_music/Pasilyo (Wedding Version) by SunKissed Lola (Cover) - David La Sol.mp3"
  },
  googleAPI:{
    messageForm: "https://docs.google.com/forms/d/e/1FAIpQLSdQmDsG6orFACRqaSSwOK8MHPfi3FY3LSKaJWaL1Ic57p0VXQ/formResponse",   //done
    message: "https://script.google.com/macros/s/AKfycbwV8MnoQ5b4NB3loafQKpphMJ1LBHrthwV7yS51F8oR3ugsiTRli1DOarT822tToQHc-A/exec",  //done
    guestList: "https://script.google.com/macros/s/AKfycbzMI-VWk9a_o28TdW7wBFsUXdZNH0bwwNJ1XA0okUyGjYBZja42wzIUOyeWTBJXkKXzKg/exec",  //done
    guestRequest: "https://script.google.com/macros/s/AKfycbzYDJZWSFIifY9HfTqJaolT412KLKWTNaXdMBWHZ6m_bAZVcgtIF08JeZqD4YKERfhE9A/exec",   //done
    entourage: "https://script.google.com/macros/s/AKfycbykKK7CK8XnLPVh0r07YUBwm6uK223HFTiu9rgmdsQHb8vxvDlNPL3Eu5pGcDN55u3sxQ/exec",  //done
    sponsors: "https://script.google.com/macros/s/AKfycbzcHsyM2KO0PYANArRef3urzmT2rUzwCmoN7Tc31MNunFMZg_FfqCoxcOyZuu1OXdq60Q/exec",  //done 
    proposalResponses: "https://script.google.com/macros/s/AKfycbwIUDKMoMIHVwbmr6KbgmBtlGRpMGj1Z9maeHSEwsFaXNi0dAH8WYhqbtiAfg_p5D4lgw/exec", // uses entourage script with action: proposal
    weddingDetails: "https://script.google.com/macros/s/AKfycbwzT-5Ve8ZR-Jvxui0RsBSC7JJg43JLikYD1lqOungptTyDHQ8ZLYeZbsi3waHDS1gA/exec",   //done
////google share 
    googleShare: "https://docs.google.com/spreadsheets/d/1F05KhYslU-a3NgUiJhUhHJrBMHnYK4xuJ8MfwcyhU3I/edit?usp=sharing", 
  },
  wedding: {
    date: "December 26, 2026",
    time: "4:00 PM",
    venue: "San Agustin Church, Intramuros",
    tagline: "are getting married!!!!!",
    theme: "Our wedding palette is inspired by timeless elegance and warmth.Motif Colors: Champagne Gold, Soft Beige, Warm Soft Brown",
    motif: "#BBCED5, #B9C3A8, #F3D8C5, #D1C4D4, #ECD8BA, #F4E8D8, #E1DCCF",
  },
  proposal: {
    // Use "Maid of Honor" for unmarried, "Matron of Honor" for married
    honorAttendant: "Matron of Honor" as "Matron of Honor" | "Maid of Honor",
    roles: proposalRoleDefinitions,
    roleIdAliases: proposalRoleIdAliases,
  },
  details: {
    rsvp: {
      deadline: "December 10, 2026",
      coordinator: "Judea Fernandez",
      phone: "0955 6088 112",
    },
  },
  contact: {
    bridePhone: "to be announced",
    groomPhone: "to be announced",
    email: "to be announced",
  },
  giftRegistry: {
    QR_1:{
    id: "Gcash",
    src: "/QR/BDO.png",
    label: "Gcash",
    accountNumber: "0949 180 ****",
    },
    QR_2:{
    id: "BDO",
    src: "/QR/BDObew.png",
    label: "BDO",
    accountNumber: "JUNE **** ********9977",
    }
  },
  ceremony: {
    location: "San Agustin Church, Intramuros",
    venue: "General Luna St, Intramuros, Manila, 1002 Metro Manila",
    map: "https://maps.app.goo.gl/pisCCRQ4ZGkHrc4e7",
    date: "December 26, 2026",
    day: "Saturday",
    time: "4:00 PM",
    processionalsTime: "3:30 PM",
    entourageTime: "3:30 PM",
    guestsTime: "3:00 PM",
    image: ["/Details/Ceremony.webp", "/Details/Ceremony2.webp"],
  },
  reception: {
    location: "The Manila Hotel - Centennial Hall A",
    venue: "1 Rizal Park, Ermita, Manila, 0913 Metro Manila",
    map: "https://maps.app.goo.gl/E9dDgP9CVbsiu7AN9",
    date: "December 26, 2026",
    day: "Saturday",
    time: "6:00 PM",
    image: ["/Details/reception.webp", "/Details/reception4.webp","/Details/reception3.webp"],
  },
  dressCode: {
    theme: "STRICTLY FORMAL",
    sponsors: {
      title: "Sponsors",
      ninang: {
        label: "Ninang",
        description: "Long gown in the shade of silver gray.",
        image: "/Details/Ninang.png",
        palette: ["#D8D3CD", "#C0C0C0", "#A9A9A9", "#969090", "#8C8686"],
      },
      ninong: {
        label: "Ninong",
        description: "Barong Tagalog and black slacks.",
        image: "/Details/Ninong.png",
        palette: ["#D0A386", "#E3C5B3", "#E4DCD1"],
      },
    },
    entourage: {
      title: "Entourage",
      bridesmaid: {
        label: "Bridesmaids",
        description: "Long gown that suits our color motif.",
        image: "/Details/bridesmaid.png",
        palette: ["#B4A3D4", "#C8A2C8"],
      },
      groomsmen: {
        label: "Groomsmen",
        description: "Long sleeve Barong Tagalog and black slacks.",
        image: "/Details/Groomsmen.png",
        palette: ["#D0A386", "#E3C5B3", "#E4DCD1"],
      },
    },
    guests: {
      title: "Guests",
      label: "Guests",
      description: "Formal attire and formal dress.",
      image: "/Details/guest.png",
      palette: ["#D9B8F5", "#A37CD2", "#E6DDD2", "#E4C5B2", "#727E40"],
    },
    paletteNote:
      "To create a cohesive and elegant celebration, we kindly encourage our guests to follow the suggested color palette above. To allow our wedding party to be easily distinguished, we respectfully ask that guests refrain from wearing white or black, as these colors are reserved for the couple and the wedding party.",
    closing:
      "Thank you for helping us bring our wedding vision to life. We can't wait to celebrate with you!",
    note: "We kindly request our guests to dress in attire following our wedding palette.",
  },
  narratives: {
    ourStory: `Once upon a signature…

Our story began with a simple signature, one that slowly turned into something magical. He was my financial advisor, and I was there to sign documents. It was July 5, 2021, and we met at the Lobby of the building. Little did we know, that ordinary day would start a story neither of us expected.

I wasn't looking for anything, yet somehow, our connection grew in its own gentle, unexpected way. And then, on June 1, 2022, our story truly began—we became us. We found a love that feels like home.

Our journey wasn't rushed, but perfectly timed. We believe that God brought us together in His own way and season.

With hearts full of gratitude, we step into this new chapter hand in hand, trusting His plan and celebrating a love rooted in faith, patience, and grace.

Today, we choose each other- again and again- and we can't wait to celebrate this new chapter with the people we love most.`,
    groom: `The first time Mark saw Catherine, time seemed to slow down. It was an ordinary day that instantly became unforgettable: one smile, one hello, and suddenly his world had a new center. He didn't have the perfect words ready, but he knew he had met someone who felt like home.

Early conversations turned into late-night talks, sharing dreams, favorite meals, and whispered prayers for a future together. With every small adventure—coffee runs, long drives, quiet walks—Mark found himself choosing her over and over again. He loved how she laughed freely, how she listened with her whole heart, and how her faith steadied him.

There were seasons of distance and long workdays, but every reunion reminded him why he stayed patient: because Catherine was worth every mile and every minute apart. When he finally knelt to ask for her hand, it wasn't a question of "if," only "when can we start forever?"`,
    bride: `Catherine remembers the first time Mark said her name. It was gentle but sure, a kindness that made her feel both seen and safe. In that softness, she found a partner who met her with the same grace she prayed to give.

Mark's steadiness won her heart: the way he showed up, even when schedules were tight, and how he always found lightness in the small things. He celebrated her wins, held space for her worries, and never hesitated to choose "us" in every decision.

Now, as they prepare to say yes before God and the people they love most, Catherine is grateful for the patience, humor, and hope Mark brings to every day. She knows this next chapter is just the start of the love story they get to write together.`,
  },
  colors: {
    primary: "#87AE73",
    secondary: "#F5F5DC",
  },
  playlist: {
    title: "A Playlist from our hearts",
    subtitle: "Songs that have been part of our journey together",
    playlistName: "June and Jonas Wedding",
    embedUrl:
    //https://open.spotify.com/embed/playlist/5ICXgzCtklT3VSvPtZ5icI?utm_source=generator&si=f2c0ef127bf04951
      "https://open.spotify.com/embed/playlist/5ICXgzCtklT3VSvPtZ5icI?utm_source=generator&theme=0&si=f2c0ef127bf04951",
    spotifyUrl: "https://open.spotify.com/playlist/5ICXgzCtklT3VSvPtZ5icI",
  },
  snapShare: {
    googleDriveLink:
      "https://drive.google.com/drive/folders/1KLl8pyF0iH00jPx0YPUMWcn5DBec8dzW?usp=sharing",
    albumQR: "/QR/AlbumQR.png",
    hashtag: ["#JuneandJonasWedding"],
    instructions: "Please scan this QR Code and upload the photos and videos you have taken during our wedding reception. We are delighted to see your snaps too!",
  },
  accommodation: {
    coordinator: {
      name: "Judea Fernandez",
      phone: "0955 6088 112",
    },
    hotels: [
      {
        name: "La Luna Resort",
        discount: "Offered 20% discount for early booking",
        facebook: "https://www.facebook.com/lalunabeachresortofficial",
      },
      {
        name: "GOSAM Beach Resort",
        discount: "Offered 10% discount",
        facebook: "https://www.facebook.com/profile.php?id=100083461714073",
      },
      {
        name: "Calicoan Villa",
        discount: "Offered 10% discount",
        facebook: "https://www.facebook.com/CalicoanVilla",
      },
      {
        name: "G Camp Beachfront",
        discount: "Offered 10% discount",
        facebook: "https://www.facebook.com/profile.php?id=100085772194096",
      },
      {
        name: "Punta Viajero Beach Resort",
        discount: "Offered 15% discount",
        phone: "0932 214 6408",
        facebook: "https://www.facebook.com/puntoviajeroresort",
      },
      { name: "Balay Sunset" },
      { name: "Balay Pacifico" },
      { name: "Casa Nala" },
      { name: "The Grey Inn" },
    ],
    carRentals: [
      {
        name: "Apex Car Rental Tacloban",
        facebook: "https://www.facebook.com/profile.php?id=61574882327115",
      },
      {
        name: "Cassey Wheels Car Rental",
        facebook: "https://www.facebook.com/search/top?q=casseywheels%20car%20rental",
      },
    ],
  },
}
