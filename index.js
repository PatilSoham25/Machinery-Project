// Placeholder for future interactions
console.log("Hero section loaded");

const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const categories = [ 
{ 
  name: "Drawbenches", 
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxQ0invwPpHXDYNxEvNUEI7NMewAYG7IU3BA&s",
  info: "A type of metal forming machine that are used for the cold drawing of a variety of different types of metal rods or tubes" 
}, 
{ 
  name: "Furnaces", 
  image: "https://www.azocleantech.com/images/Article_Images/ImageForArticle_999_15766671971034419.png",
  info: "A device that generates intense heat for various purposes, from heating buildings (using air, water, or steam) to melting metals or treating materials in industries, functioning via fuel combustion or electricity" 
}, 
{ 
  name: "Recoilers", 
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvzDCtctkHLDFAZtXKOAoP4PSCuhx_ynUMXg&s",
  info: "Industrial machines that rewind processed materials, like metal strips, paper, or plastic, into tight, manageable coils" 

}, 
{ 
  name: "Complete Plants", 
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSvHtvUdydABi4bCDP1zewXGaFVf_R5mo_hw&s",
  info: "Fully integrated, large-scale industrial systems or production lines, encompassing all necessary machinery, equipment, and infrastructure for a specific manufacturing process, like chemical production, food processing, or cement manufacturing, often sold as turnkey solutions or used equipment." 

}, 
{ 
  name: "Slitters", 
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmEZLvvPdbRX3bWK15rOE3_vLtu68sW3Qnkw&s",
  info: "Industrial machines that cut large rolls of material (like paper, plastic film, foil, fabric, or metal) lengthwise into narrower, precise strips, often using rotary blades." 
}, 
{ 
  name: "Wire Machinery", 
  image: "https://www.sarvasv.com/gifs/w3.jpg",
  info: "A broad range of industrial equipment used to process, shape, and manufacture wires." 
}, 
{ 
  name: "Swagers", 
  image: "https://www.wnealservices.com/wp-content/uploads/2018/01/hand-swager-200-hs200-main2.png",
  info: "A metal-forming technique in which the metal of one part is deformed to fit around another part by either pressing or hammering, or by forcing the material through a die." 
}, 
{ 
  name: "Extrusion Presses", 
  image: "https://live.cdn.cms.sms-group.com/_processed_/1/5/csm_20151130_3D_Forging-Al_fmt2_43d234c672.webp",
  info: "A heavy-duty industrial machine that uses immense hydraulic force to push metal (like aluminum, copper, brass) or plastic through a shaped die, creating long, continuous profiles or complex parts with precise cross-sections for construction, automotive, and electronics." 
}, 
{ 
  name: "Straighteners", 
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjiL6ETLtBuu3yUrQQ2gXIeVZ4Ygx_fPvdHQ&s",
  info: "A specialized piece of equipment used to correct bends, warps, and curves in metal materials such as sheets, plates, bars, pipes, rods, and structural beams." 
}, 
{ 
  name: "Tube Machinery", 
  image: "https://img.freepik.com/free-photo/machines-industrial-building_140725-7605.jpg?semt=ais_hybrid&w=740&q=80",
  info: "A encompasses equipment for manufacturing, fabricating, and processing metal or plastic tubes and pipes." 
}, 
{ 
  name: "Rolling Mills", 
  image: "https://d2ykdomew87jzd.cloudfront.net/Blog/4-Z-Mill.webp",
  info: "A machine that uses cylindrical rolls to squeeze and shape metal, reducing its thickness and changing its cross-section into useful forms like sheets, bars, or structural shapes, using either hot or cold temperatures, crucial for producing steel, aluminum, and other metals." 
}, 
{ 
  name: "Casting Machines", 
  image: "https://dam.buhlergroup.com/rendition/6001b1f58d6e411f8562ef47d88d7392/-FPNG-TwebProduct_1x1-S800x800",
  info: "A industrial equipment that shapes molten metal into desired forms using molds."
} 
];

const grid = document.getElementById("categoryGrid");
const viewMoreBtn = document.getElementById("viewMoreBtn");

const INITIAL_COUNT = 4;
let isExpanded = false;

/* render function */
function renderCategories() {
  grid.innerHTML = "";

  const visibleItems = isExpanded ? categories : categories.slice(0, INITIAL_COUNT);

  visibleItems.forEach(cat => {
    const card = document.createElement("div");
    card.className = "category-card";

    card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}">
      <div class="category-content">
        <h3>${cat.name}</h3>
        <p>${cat.info}</p>
      </div>
    `;

    grid.appendChild(card);
  });

  viewMoreBtn.textContent = isExpanded ? "View Less" : "View More";
}

/* toggle */
  viewMoreBtn.addEventListener("click", () => {
    window.location.href = "products.html";

  /* smooth scroll back on View Less */
  if (!isExpanded) {
    document.querySelector(".categories-hero")
      .scrollIntoView({ behavior: "smooth" });
  }
});

/* initial render */
renderCategories();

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
    { name: "Bombardier", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQoECITMcsl3Bpi0C0Eg-WlismamFgPzZMIw&s" },
    { name: "Conestoga", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Conestoga_College_logo.svg/1200px-Conestoga_College_logo.svg.png" },
    { name: "General Dynamics", logo: "https://logos-world.net/wp-content/uploads/2022/07/General-Dynamics-Logo.png" },
    { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Magellan Aerospace", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kpIadYqR3gIjy504lHl6QSb810vnEMIYVA&s" },
    { name: "National Defence", logo: "https://vishwabharatigurukul.com/wp-content/uploads/2021/05/NDA-Logo.png" },
    { name: "thyssenkrupp", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Thyssenkrupp_AG_Logo_2015.svg/1200px-Thyssenkrupp_AG_Logo_2015.svg.png" },
    { name: "University of Guelph", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/University_of_Guelph_logo.svg" }
  ];

  const container = document.getElementById("clients");

  // Add logos twice (for infinite effect)
  [...clients, ...clients].forEach(client => {
    const div = document.createElement("div");
    div.className = "client-logo";
    div.innerHTML = `<img src="${client.logo}" alt="${client.name}">`;
    container.appendChild(div);
  });

  let scrollSpeed = 0.5;
  let isPaused = false;

  function autoScroll() {
    if (!isPaused) {
      container.scrollLeft += scrollSpeed;

      if (container.scrollLeft >= container.scrollWidth / 2) {
        container.scrollLeft = 0;
      }
    }
    requestAnimationFrame(autoScroll);
  }

  // Pause on hover
  container.addEventListener("mouseenter", () => isPaused = true);
  container.addEventListener("mouseleave", () => isPaused = false);

  autoScroll();
});


// Placeholder for future interactions
console.log("Footer loaded");


