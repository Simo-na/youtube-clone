const id = Number(new URLSearchParams(window.location.search).get("id"));
const selectedVideo = videos.find(video => video.id === id) || videos[0];
const player = document.querySelector(".video-player");

const playerMarkup = selectedVideo.video
  ? `<video controls autoplay poster="${selectedVideo.thumbnail}"><source src="${selectedVideo.video}" type="video/mp4">Your browser does not support video playback.</video>`
  : `<div class="video-placeholder" style="background-image: linear-gradient(rgba(0,0,0,.28), rgba(0,0,0,.28)), url('${selectedVideo.thumbnail}')"><i class="fa-solid fa-play"></i><p>Video file not added yet</p></div>`;

player.innerHTML = `${playerMarkup}<h1>${selectedVideo.title}</h1><p class="watch-meta">${selectedVideo.views} &bull; ${selectedVideo.time}</p><div class="watch-actions"><div class="channel-row"><img src="${selectedVideo.profile}" alt="${selectedVideo.channel}"><div><strong>${selectedVideo.channel}</strong><small>1.2M subscribers</small></div><button class="subscribe-btn">Subscribe</button></div><div><button><i class="fa-regular fa-thumbs-up"></i> Like</button><button><i class="fa-solid fa-share"></i> Share</button><button><i class="fa-solid fa-ellipsis"></i></button></div></div><div class="description"><strong>${selectedVideo.channel}</strong><p>Watch this video and explore more content from ${selectedVideo.channel}.</p></div>`;

const relatedVideos = document.querySelector(".related-videos");
relatedVideos.innerHTML = `<h2>Up next</h2>${videos.filter(video => video.id !== selectedVideo.id).map(video => `
  <article class="related-card"><a class="related-thumbnail" href="watch.html?id=${video.id}"><img src="${video.thumbnail}" alt="${video.title}"><span class="duration">${video.duration}</span></a><div class="related-text"><a href="watch.html?id=${video.id}"><h3>${video.title}</h3></a><p>${video.channel}</p><p>${video.views} &bull; ${video.time}</p></div></article>`).join("")}`;
