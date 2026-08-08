const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector(".hamburger-menu");

menuButton?.addEventListener("click", () => {
  document.body.classList.toggle("sidebar-collapsed");
  menuButton.setAttribute("aria-expanded", String(!document.body.classList.contains("sidebar-collapsed")));
});

document.querySelector(".middle-nav")?.addEventListener("submit", event => event.preventDefault());

document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category-btn.selected")?.classList.remove("selected");
    button.classList.add("selected");
  });
});

const videoGrid = document.querySelector(".video-grid");
if (videoGrid) {
  videoGrid.innerHTML = videos.map(video => `
    <article class="video-card">
      <a class="thumbnail-link" href="watch.html?id=${video.id}" aria-label="Watch ${video.title}">
        <img class="thumbnail" src="${video.thumbnail}" alt="${video.title}">
        <span class="duration">${video.duration}</span>
      </a>
      <div class="video-info">
        <img class="channel-picture" src="${video.profile}" alt="${video.channel}">
        <div class="video-text"><a href="watch.html?id=${video.id}"><h3>${video.title}</h3></a><p>${video.channel}</p><p>${video.views} &bull; ${video.time}</p></div>
      </div>
    </article>`).join("");
}
