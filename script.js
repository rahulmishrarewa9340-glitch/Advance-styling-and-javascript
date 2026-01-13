// Image Carousel
let imageIndex = 1;
const image = document.getElementById("carouselImage");

function nextImage() {
  imageIndex++;
  image.src = `https://picsum.photos/400/250?${imageIndex}`;
}

function prevImage() {
  imageIndex--;
  if (imageIndex < 1) imageIndex = 1;
  image.src = `https://picsum.photos/400/250?${imageIndex}`;
}

// API Fetch (Joke API)
function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      document.getElementById("joke").innerText =
        `${data.setup} 🤣 ${data.punchline}`;
    })
    .catch(() => {
      document.getElementById("joke").innerText =
        "Failed to load joke!";
    });
}