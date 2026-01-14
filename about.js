const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Simple hover effect (optional)
document.querySelectorAll(".process-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.querySelector("circle").style.strokeDashoffset = "0";
  });

  card.addEventListener("mouseleave", () => {
    if (!card.classList.contains("active")) {
      card.querySelector("circle").style.strokeDashoffset = "120";
    }
  });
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
