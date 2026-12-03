// Files are shown top to bottom in this exact order.
// .gif files become 1920x400 banners, everything else is a 1920x1080 image.
const files = [
    "Portfolio-1.png",
    "Portfolio-2.png",
    "Branding.gif",
    "Portfolio-3.png",
    "Portfolio-4.png",
    "Logo Design.gif",
    "Portfolio-5.png",
    "Portfolio-6.png",
    "Social Media Design.gif",
    "Portfolio-7.png",
    "Portfolio-8.png",
    "Poster Design.gif",
    "Portfolio-9.png",
    "Portfolio-10.png",
    "Portfolio-11.png",
    "Portfolio-12.png",
    "Portfolio-13.png",
    "Portfolio-14.png",
    "Banner.gif",
    "Portfolio-15.png",
    "Portfolio-16.png",
    "Portfolio-17.png",
    "Jersey Design.gif",
    "Portfolio-18.png",
    "Portfolio-19.png",
    "Portfolio-20.png",
    "Portfolio-21.png",
];

const portfolio = document.getElementById("portfolio");

files.forEach((name) => {
    const isGif = name.toLowerCase().endsWith(".gif");
    const img = document.createElement("img");

    img.src = encodeURI("images/" + name);   // encodeURI handles spaces in names
    img.className = isGif ? "banner" : "work";
    img.alt = name.replace(/\.[^.]+$/, "").replace(/-/g, " ");
    img.loading = "lazy";

    portfolio.appendChild(img);
});
