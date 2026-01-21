function makeSongs(type) {
    return [
        { title: "Intro " + type, artist: "Various", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
        { title: type + " Vibes", artist: "NCS", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
        { title: "Deep " + type, artist: "Featured", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
        { title: type + " Anthem", artist: "Top Hit", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
        { title: "Outro " + type, artist: "The Band", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" }
    ];
}

var albums = [
    { title: "Gaming Mix 2025", artist: "NCS & more", cover: "https://picsum.photos/seed/101/300/300", songs: makeSongs("Gaming") },
    { title: "Lofi Study Beats", artist: "Chillhop Music", cover: "https://picsum.photos/seed/202/300/300", songs: makeSongs("Lofi") },
    { title: "Gym Hardstyle", artist: "Zyzz Legacy", cover: "https://picsum.photos/seed/303/300/300", songs: makeSongs("Hardstyle") },
    { title: "Top Hits Global", artist: "Viral 50", cover: "https://picsum.photos/seed/404/300/300", songs: makeSongs("Pop") }
];

var myLibrary = [];
var likedSongs = [];

function hideAllViews() {
    document.getElementById("homeView").style.display = "none";
    document.getElementById("libraryView").style.display = "none";
    document.getElementById("likedView").style.display = "none";
    document.getElementById("albumDetailView").style.display = "none";
    document.getElementById("nav-home").className = "";
    document.getElementById("nav-lib").className = "";
    document.getElementById("nav-liked").className = "";
}

function showHome() {
    hideAllViews();
    document.getElementById("homeView").style.display = "block";
    document.getElementById("nav-home").className = "active";
    showHomeGrid();
}

function showLibrary() {
    hideAllViews();
    document.getElementById("libraryView").style.display = "block";
    document.getElementById("nav-lib").className = "active";
    document.getElementById("libraryView").innerHTML = "<h3 style='text-align:center; padding:20px;'>Library is empty (Demo)</h3>";
}

function showLiked() {
    hideAllViews();
    document.getElementById("likedView").style.display = "block";
    document.getElementById("nav-liked").className = "active";
    document.getElementById("likedSongsContainer").innerHTML = "<h3 style='text-align:center; padding:20px;'>No liked songs (Demo)</h3>";
}

function showHomeGrid() {
    var container = document.getElementById("albumGridContainer");
    container.innerHTML = "";
    for (var i = 0; i < albums.length; i++) {
        container.innerHTML += "<div class='card' onclick='openAlbum(" + i + ")'>" +
            "<img src='" + albums[i].cover + "'><h3>" + albums[i].title + "</h3><p>" + albums[i].artist + "</p></div>";
    }
}

function openAlbum(index) {
    hideAllViews();
    document.getElementById("albumDetailView").style.display = "block";
    var album = albums[index];

    document.getElementById("albumTitleDisplay").innerHTML =
        album.title + " <button style='background: #240f47; color: white; border: none; padding: 8px 12px; border-radius: 5px; cursor: pointer;' onclick='toggleLibrary()'>Save Album</button>";

    var container = document.getElementById("albumSongsContainer");
    container.innerHTML = "";

    for (var i = 0; i < album.songs.length; i++) {
        var song = album.songs[i];
        var row = "<div class='song-item' onclick='playMusic(\"" + song.url + "\", \"" + song.title + "\", \"" + song.artist + "\", \"song" + i + "\")'>";
        row += "<div class='song-info'><b>" + (i + 1) + ". " + song.title + "</b><span>" + song.artist + "</span></div>";
        row += "<span onclick='toggleLike()'>♡</span>";
        row += "<div class='play-icon' id='song" + i + "'>▶</div></div>";
        container.innerHTML += row;
    }
}

function toggleLibrary() {
    var btn = event.target;
    if (btn.innerText == "Save Album") { btn.innerText = "Saved!"; }
    else { btn.innerText = "Save Album"; }
}

function toggleLike() {
    var heart = event.target;
    heart.innerText = (heart.innerText == "♡") ? "❤️" : "♡";
}

var currentUrl = "";
function playMusic(url, title, artist, iconId) {
    var audio = document.getElementById("audioControl");
    if (currentUrl != url) {
        currentUrl = url;
        audio.src = url;
        document.getElementById("playerTitle").innerText = title;
        document.getElementById("playerArtist").innerText = artist;
        document.getElementById("playerImg").src = "https://picsum.photos/seed/500/50/50";
    }
    if (audio.paused) { audio.play(); document.getElementById(iconId).innerText = "⏸"; }
    else { audio.pause(); document.getElementById(iconId).innerText = "▶"; }
}

showHome();
function openBlend() { document.getElementById("blendModal").style.display = "block"; }
function closeBlend() { document.getElementById("blendModal").style.display = "none"; }