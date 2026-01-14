const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

const categories = {
  drawbenches: {
    name: "Drawbenches",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxQ0invwPpHXDYNxEvNUEI7NMewAYG7IU3BA&s",
    description: `
      A "draw bench" describes two things: either an industrial metalworking machine that pulls metal through a die to reduce its size and shape (like for tubes/rods), or a workbench for drawing/jewelry making where wire or metal is pulled through dies for shaping. Both types involve drawing material through a shaped opening (a die) to achieve precise dimensions, smooth finishes, and enhanced strength in the final product, differing mainly in scale from heavy machinery to tabletop tools. 
      Industrial Draw Bench
          Function: Cold-works metal (tubes, rods, bars) by pulling them through a die, reducing diameter/thickness and increasing length/strength.              
          Mechanism: A motor pulls a trolley holding the material through a tungsten carbide die.      
          Features: Heavy-duty chain drive, die holder, hydraulic grippers, lubrication system.     
          Applications: Automotive (brake lines), aerospace, construction, HVAC, furniture.
    `
  },

  furnaces: {
    name: "Furnaces",
    image: "https://www.azocleantech.com/images/Article_Images/ImageForArticle_999_15766671971034419.png",
    description: `
      A furnace is an enclosed structure or appliance that generates intense heat, primarily for industrial processes like melting metals, heat-treating materials (annealing, tempering), or for large-scale building heating systems, functioning by converting fuel (gas, oil, coal) or electricity into thermal energy. They operate through fuel combustion or electrical resistance, transferring heat directly to materials or indirectly via air, water, or steam, and vary widely in design and application, from residential central heating to complex industrial kilns. 
      Key Functions & Applications
      Industrial Heat: Melting, forging, rolling, and heat treatment of metals (steel, aluminum) for improved properties like strength or ductility.
      Manufacturing: Producing glass, ceramics, and other materials requiring high temperatures.
      Power Generation: Creating steam for electricity in power plants.
      Residential Heating: Central heating systems for buildings, distributing warm air or water.`
  },
  
  recoilers: {
    name: "Recoilers",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvzDCtctkHLDFAZtXKOAoP4PSCuhx_ynUMXg&s",
    description: `
      A recoiler machine is a crucial piece of industrial equipment used to wind materials, such as metal strips, wires, cables, and various films, into compact, tightly wound coils or onto reels after they have been processed by a production line. It plays a vital role in material handling, storage, and transport across numerous manufacturing sectors. 
      Key operational aspects include:
      Tension Control: Advanced tension control systems, often managed by PLC or CNC, are used to ensure consistent and precise winding, preventing material deformation or breakage.
      Automation: Modern recoilers are highly automated, featuring sensors, variable speed drives, and programmable logic controllers to monitor and adjust speed, alignment, and other parameters, reducing the need for manual labor and enhancing safety.
      Material Handling: Recoilers are designed to handle a wide range of coil sizes and weights, with features like coil cars and expanding mandrels to facilitate efficient loading and unloading. 
      `
  },

  completePlants: {
    name: "Complete Plants",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSvHtvUdydABi4bCDP1zewXGaFVf_R5mo_hw&s",
    description: `
    In the machinery industry, a "complete plant" refers to a large-scale, complex industrial facility that integrates various interconnected subsystems, equipment, and components to perform a specific function, such as manufacturing, processing, or power generation. These plants are usually custom-designed and built as unique, one-off projects tailored to specific operational requirements.
    Key Characteristics of a Complete Plant
    Integrated Systems: A complete plant is not just a single machine but a functional overall system combining elements like mechanics, hydraulics, electronics, and software into a unified whole.
    Complexity: The performance of the entire system relies on the correct interaction of all its subsystems, resulting in a high degree of complexity.
    Customization: Due to diverse needs across industries, plants are often custom-made, requiring specialized design and engineering processes.
    Scale: They are typically large facilities designed for industrial production, assembly, or processing on a significant scale.`
  },

  slitters: {
    name: "Slitters",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmEZLvvPdbRX3bWK15rOE3_vLtu68sW3Qnkw&s",
    description: `In the machinery industry, a slitter (or slitting machine/slitter rewinder) is a key converting machine that precisely cuts large "jumbo" rolls of material (like paper, film, foil, fabric, or metal) into narrower, customized strips (daughter rolls) for specific downstream manufacturing or packaging needs, using various blade systems (razor, shear, crush) in an automated unwind-cut-rewind process to ensure quality, waste reduction, and efficiency. 
    Key Functions & Process
    Unwind: A large master roll is mounted and unwound with controlled tension.
    Slitting Station: The material passes through precision blades (rotary or shear) that cut it into multiple narrower strips.
    Rewind: The slit strips are wound onto new cores to create smaller, usable rolls, often on dual rewind shafts (duplex) for continuous operation. `
  },

  wireMachinery: {
    name: "Wire Machinery",
    image: "https://www.sarvasv.com/gifs/w3.jpg",
    description: `
    Wire machinery in the industrial sector involves sophisticated equipment that processes raw materials like copper, steel, or aluminum into finished wires and cables, primarily through wire drawing (pulling through dies to reduce diameter) and stranding/bunching (twisting wires together), essential for creating everything from standard wiring to high-capacity power cables, with machines like drawing machines, extruders, stranding machines, and armoring machines forming the core of production lines. 
    Key Functions & Benefits
    Dimensional Control: Achieve exact wire diameters for consistent performance.
    Material Enhancement: Improve tensile strength, roundness, and surface quality.
    Product Diversity: Produce a vast range of products from fine electronic wires to heavy industrial cables.
    Automation: Modern machines feature advanced controls, sensors (for breaks), and integrated cooling/filtering systems for efficiency and reliability. `
  }, 

  swagers: {
    name: "Swagers",
    image: "https://www.wnealservices.com/wp-content/uploads/2018/01/hand-swager-200-hs200-main2.png",
    description: `A swaging machine, also known as a swager, is a mechanical device in the machinery industry used to shape or form metal components (typically tubes, rods, or wires) by applying radial forces or a rapid succession of hammer blows through dies. This process permanently deforms the material without removing any chips or scraps, which improves the material's grain structure and enhances its strength and durability. 
    Description of the Swaging Process
    The primary function of a swaging machine is to alter the dimensions of a workpiece, generally to: 
    Reduce or expand the diameter of a tube or rod.
    Create tapers or points on the ends of material for subsequent drawing operations.
    Attach fittings or terminals to cables, pipes, or hoses, creating a strong, permanent, and often leak-proof mechanical joint (also known as crimping or mechanical splicing for wire ropes).
    Form specific internal or external shapes using a mandrel or specialized dies. `
  },

  extrusionPresses: {
    name: "Extrusion Presses",
    image: "https://live.cdn.cms.sms-group.com/_processed_/1/5/csm_20151130_3D_Forging-Al_fmt2_43d234c672.webp",
    description: `Extrusion presses are heavy-duty hydraulic machines in the machinery industry that shape materials like aluminum, copper, and plastics by forcing them through a shaped die under immense pressure, creating continuous profiles (rods, tubes, complex shapes) for construction, automotive, and electronics. These systems use heated material billets, a ram, and a die to form products with consistent cross-sections, featuring advanced automation, high productivity, and precise control for diverse industrial applications. 
    Key Components & Process:
    Heated Billet: A metal slug or block is heated to make it pliable.
    Hydraulic System: Generates the massive force needed.
    Container/Canister: Holds the billet under pressure.
    Ram & Dummy Block: The ram pushes the dummy block, which pushes the billet.
    Die: The crucial shaping tool, forcing the material into a specific profile.
    Process: Heated material is loaded, pressed through the die, and the resulting profile is cut, straightened, and potentially heat-treated. `
  }
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const product = categories[id];
const container = document.getElementById("productDetail");

container.innerHTML = `
  <div class="experience-container">
    <div class="experience-text"  data-aos="fade-right" data-aos-duration="1500">
      <h1>${product.name}</h1>
      <p>${product.description}</p>
    </div>

    <div class="experience-image" data-aos="fade-left" data-aos-duration="1500">
      <img src="${product.image}" />
    </div>
  </div>
`;