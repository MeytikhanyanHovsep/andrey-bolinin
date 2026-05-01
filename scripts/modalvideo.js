const modalVideo = document.getElementById("modalVideo")
const videoBox = document.getElementById("videoBox")
function setModalVideo(url) {
    modalVideo.classList.toggle("active-video-modal")

    if (url)
        videoBox.setAttribute("src", "https://www.youtube.com/embed/" + url)
}