// Placeholder for future interactions
console.log("Hero section loaded");

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const data = [
  {
    name: "Drawbenches",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxQ0invwPpHXDYNxEvNUEI7NMewAYG7IU3BA&s"
  },
  {
    name: "Furnaces",
    image: "https://www.azocleantech.com/images/Article_Images/ImageForArticle_999_15766671971034419.png"
  },
  {
    name: "Recoilers",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvzDCtctkHLDFAZtXKOAoP4PSCuhx_ynUMXg&s"
  },
  {
    name: "Complete Plants",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSvHtvUdydABi4bCDP1zewXGaFVf_R5mo_hw&s"
  },
  {
    name: "Slitters",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmEZLvvPdbRX3bWK15rOE3_vLtu68sW3Qnkw&s"
  },
  {
    name: "Wire Machinery",
    image: "https://www.sarvasv.com/gifs/w3.jpg"
  },
  {
    name: "Swagers",
    image: "https://www.wnealservices.com/wp-content/uploads/2018/01/hand-swager-200-hs200-main2.png"
  },
  {
    name: "Extrusion Presses",
    image: "https://live.cdn.cms.sms-group.com/_processed_/1/5/csm_20151130_3D_Forging-Al_fmt2_43d234c672.webp"
  },
  {
    name: "Straighteners",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjiL6ETLtBuu3yUrQQ2gXIeVZ4Ygx_fPvdHQ&s"
  },
  {
    name: "Tube Machinery",
    image: "https://img.freepik.com/free-photo/machines-industrial-building_140725-7605.jpg?semt=ais_hybrid&w=740&q=80"
  },
  {
    name: "Rolling Mills",
    image: "https://d2ykdomew87jzd.cloudfront.net/Blog/4-Z-Mill.webp"
  },
  {
    name: "Casting Machines",
    image: "https://dam.buhlergroup.com/rendition/6001b1f58d6e411f8562ef47d88d7392/-FPNG-TwebProduct_1x1-S800x800"
  }
];

const cards = document.getElementById("cards");

data.forEach(item => {
  const div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <img src="${item.image}" alt="${item.name}">
    <p>${item.name}</p>
  `;

  cards.appendChild(div);
});

// Simple JS placeholder
console.log("Experience section loaded");

const racerImg = [
  {
    text: "100+ years of experience",
    icon: "https://racerinternational.com/wp-content/uploads/100-years-of-experience-1.svg"
  },
  {
    text: "All machines are built locally from the ground up",
    icon: "https://img.icons8.com/ios-filled/100/robot.png"
  },
  {
    text: "Only engine lathe manufacturer in North America",
    icon: "https://racerinternational.com/wp-content/uploads/only-engine-1.svg"
  },
  {
    text: "Innovative designs",
    icon: "	https://racerinternational.com/wp-content/uploads/innovative-designs-1.svg"
  },
  {
    text: "Research-based approach",
    icon: "https://racerinternational.com/wp-content/uploads/research-based-approach-1.svg"
  }
];

const container = document.getElementById("racer-cards");

racerImg.forEach(item => {
  const card = document.createElement("div");
  card.className = "racer-card";

  card.innerHTML = `
    <img src="${item.icon}" alt="icon" />
    <p>${item.text}</p>
  `;

  container.appendChild(card);
});

document.addEventListener("DOMContentLoaded", () => {
  const clients = [
    {
      name: "Bombardier",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQoECITMcsl3Bpi0C0Eg-WlismamFgPzZMIw&s"
    },
    {
      name: "Conestoga",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Conestoga_College_logo.svg/1200px-Conestoga_College_logo.svg.png"
    },
    {
      name: "General Dynamics",
      logo: "https://logos-world.net/wp-content/uploads/2022/07/General-Dynamics-Logo.png"
    },
    {
      name: "Google",
      logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg"
    },
    {
      name: "Magellan Aerospace",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kpIadYqR3gIjy504lHl6QSb810vnEMIYVA&s"
    },
    {
      name: "National Defence",
      logo: "https://vishwabharatigurukul.com/wp-content/uploads/2021/05/NDA-Logo.png"
    },
    {
      name: "thyssenkrupp",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Thyssenkrupp_AG_Logo_2015.svg/1200px-Thyssenkrupp_AG_Logo_2015.svg.png"
    },
    {
      name: "University of Guelph",
      logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/University_of_Guelph_logo.svg"
    }
  ];

  const container = document.getElementById("clients");

  clients.forEach(client => {
    const div = document.createElement("div");
    div.className = "client-logo";

    div.innerHTML = `
      <img src="${client.logo}" alt="${client.name}">
    `;

    container.appendChild(div);
  });
});


// Placeholder for future interactions
console.log("Footer loaded");


