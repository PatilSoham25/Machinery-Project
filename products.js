  const menuIcon = document.getElementById("menuIcon");
  const navLinks = document.getElementById("navLinks");

  menuIcon.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });


const categories = [
  {
    id: "drawbenches",
    name: "Drawbenches",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxQ0invwPpHXDYNxEvNUEI7NMewAYG7IU3BA&s",
    info: "A type of metal forming machine used for cold drawing metal rods or tubes."
  },
  {
    id: "furnaces",
    name: "Furnaces",
    image: "https://www.azocleantech.com/images/Article_Images/ImageForArticle_999_15766671971034419.png",
    info: "Industrial heating systems used for metal processing."
  },
  {
    id: "recoilers",
    name: "Recoilers", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvzDCtctkHLDFAZtXKOAoP4PSCuhx_ynUMXg&s", 
    info: "Industrial machines that rewind processed materials, like metal strips, paper, or plastic, into tight, manageable coils."
  },
  { 
    id: "completePlants",
    name: "Complete Plants", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSvHtvUdydABi4bCDP1zewXGaFVf_R5mo_hw&s", 
    info: "Fully integrated, large-scale industrial systems or production lines, encompassing all necessary machinery, equipment, and infrastructure for a specific manufacturing process, like chemical production, food processing, or cement manufacturing, often sold as turnkey solutions or used equipment." 
  },
  { 
    id: "slitters",
    name: "Slitters", 
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmEZLvvPdbRX3bWK15rOE3_vLtu68sW3Qnkw&s", 
    info: "Industrial machines that cut large rolls of material (like paper, plastic film, foil, fabric, or metal) lengthwise into narrower, precise strips, often using rotary blades." 
  },
  { 
    id: "wireMachinery",
    name: "Wire Machinery", 
    image: "https://www.sarvasv.com/gifs/w3.jpg", 
    info: "A broad range of industrial equipment used to process, shape, and manufacture wires." 
  },
  { 
    id: "swagers",
    name: "Swagers", 
    image: "https://www.wnealservices.com/wp-content/uploads/2018/01/hand-swager-200-hs200-main2.png", 
    info: "A metal-forming technique in which the metal of one part is deformed to fit around another part by either pressing or hammering, or by forcing the material through a die." 

  },
  { 
    id: "extrusionPresses",
    name: "Extrusion Presses", 
    image: "https://live.cdn.cms.sms-group.com/_processed_/1/5/csm_20151130_3D_Forging-Al_fmt2_43d234c672.webp", 
    info: "A heavy-duty industrial machine that uses immense hydraulic force to push metal (like aluminum, copper, brass) or plastic through a shaped die, creating long, continuous profiles or complex parts with precise cross-sections for construction, automotive, and electronics." 
  }
];

const grid = document.getElementById("productGrid");

categories.forEach(cat => {
  const card = document.createElement("div");
  card.className = "category-card";

  card.innerHTML = `
    <img src="${cat.image}" />
    <div class="category-content">
      <h3>${cat.name}</h3>
      <p>${cat.info}</p>
    </div>
  `;

  card.addEventListener("click", () => {
    window.location.href = `product-detail.html?id=${cat.id}`;
  });

  grid.appendChild(card);
});
