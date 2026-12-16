const images = [

    {
src:"images/gallery/016.jpg",
caption:"Billy Maximoff 낙서"
},

    {
src:"images/gallery/015.jpg",
caption:"트최그(글씨X)"
},

    {
src:"images/gallery/014.jpg",
caption:"트최그"
},
    
{
src:"images/gallery/013.jpg",
caption:"낙서"
},

    {
src:"images/gallery/012.jpg",
caption:"추석기념 로키실비"
},

    {
src:"images/gallery/011.jpg",
caption:"로키 전신 합작 크롭"
},

    {
src:"images/gallery/010.jpg",
caption:"로키 전신 합작"
},
    
{
src:"images/gallery/009.jpg",
caption:"맘찍한 트친 그림그려주기"
},

{
src:"images/gallery/008.jpg",
caption:"miss you"
},

{
src:"images/gallery/007.jpg",
caption:"未来で待ってる。"
},

{
src:"images/gallery/006.jpg",
caption:"로키실비"
},

{
src:"images/gallery/005.jpg",
caption:"아스가르드 4남매"
},

{
src:"images/gallery/004.jpg",
caption:"로키 키우기"
},

{
src:"images/gallery/003.jpg",
caption:"Sophia Di Martino"
},

{
src:"images/gallery/002.jpg",
caption:"버키"
},

{
src:"images/gallery/001.jpg",
caption:"버키 낙서"
}

];

let current = 0;

function openLightbox(index) {
    current = index;
    updateImage();
    document.getElementById("lightbox").classList.add("show");
}

function closeLightbox() {
    document.getElementById("lightbox").classList.remove("show");
}

function updateImage() {
    document.getElementById("lightbox-img").src = images[current].src;
    document.getElementById("caption").textContent = images[current].caption;
}

// function changeImage(step) {
//    current += step;

//    if (current < 0) {
//        current = images.length - 1;
//    }

//    if (current >= images.length) {
//        current = 0;
//    }

//    updateImage();
//}

function changeImage(step) {

    const img = document.getElementById("lightbox-img");

    // PC에서는 기존 방식 그대로
    if (window.innerWidth > 768) {

        current += step;

        if (current < 0) current = images.length - 1;
        if (current >= images.length) current = 0;

        updateImage();
        return;
    }

    // 모바일 전용 애니메이션
    if (img.classList.contains("animating")) return;

    img.classList.add("animating");

    const outClass = step > 0 ? "slide-out-right" : "slide-out-left";
    const inClass = step > 0 ? "slide-in-right" : "slide-in-right";

    img.classList.add(outClass);

    setTimeout(() => {

        current += step;

        if (current < 0) current = images.length - 1;
        if (current >= images.length) current = 0;

        updateImage();

        img.classList.remove(outClass);
        img.classList.add(inClass);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {

                img.classList.remove(inClass);

                setTimeout(() => {
                    img.classList.remove("animating");
                }, 300);

            });
        });

    }, 300);
}

document.addEventListener("keydown", function (e) {

    const lightbox = document.getElementById("lightbox");

    if (e.key === "Escape") {

        if (lightbox.classList.contains("show")) {
            closeLightbox();
        } else {

            // gallery.html에서만 Home으로 이동
            if (window.location.pathname.includes("gallery")) {
                window.location.href = "index.html";
            }

        }

    }

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowLeft") changeImage(-1);
    if (e.key === "ArrowRight") changeImage(1);

});

document.getElementById("lightbox").addEventListener("click", function (e) {
    if (e.target.id === "lightbox") {
        closeLightbox();
    }
});

// 메인 미리보기 만들기
const preview = document.getElementById("preview-gallery");

if (preview) {

    images.slice(0, 5).forEach((image, index) => {

        preview.innerHTML += `
            <a href="#" onclick="openLightbox(${index});return false;">
                <img src="${image.src}">
            </a>
        `;

    });

}


// 갤러리 페이지 만들기
const gallery = document.getElementById("gallery");

if (gallery) {

    images.forEach((image, index) => {

        gallery.innerHTML += `
            <a href="#" onclick="openLightbox(${index});return false;">
                <img src="${image.src}">
            </a>
        `;

    });

}

// 모바일 터치 스와이프 기능

let touchStartX = 0;
let touchEndX = 0;

const lightboxImg = document.getElementById("lightbox-img");

lightboxImg.addEventListener("touchstart", function(e) {
    touchStartX = e.changedTouches[0].screenX;
});

lightboxImg.addEventListener("touchend", function(e) {
    touchEndX = e.changedTouches[0].screenX;

    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 50) {

        if (difference > 0) {
            changeImage(1);
        } else {
            changeImage(-1);
        }

    }
});


const quotes = [

    "I am Loki of Asgard.",
    "Kneel!!",
    "Kneel before me. I said, KNEEL!!!",
    "I have been falling...! for 30 minutes!",
    "Your savior is here!!!",
    "I, Loki, Prince of Asgard. ...Odinson. rightful king of Jotunheim, the God of Mischief, do hereby pledge to you my undying fidelity.",
    "I assure you, Brother. The sun will shine on us again.",
    "Glorious purpose⋯.",
    "Love is a dagger.",
    "For you, for all of us.",
    "I know what I want. I know what kind of god I need to be.",
    "We are playing god.",
    "Good. 'Cause that's not who I am anymore. I'm Sylvie now.",
    "I need your unique Loki perspective.",
    "For all time. Always.",

];

const randomQuote = quotes[
    Math.floor(Math.random() * quotes.length)
];

const quote = document.getElementById("quote");

if (quote) {
    quote.textContent =
        quotes[Math.floor(Math.random() * quotes.length)];
}

// 우클릭 방지
document.addEventListener("contextmenu", function(e){
    e.preventDefault();
});

// 드래그 방지
document.addEventListener("dragstart", function(e){
    e.preventDefault();
});

// 복사 방지
document.addEventListener("copy", function(e){
    e.preventDefault();
});

// 잘라내기 방지
document.addEventListener("cut", function(e){
    e.preventDefault();
});

// 붙여넣기 방지(선택)
document.addEventListener("paste", function(e){
    e.preventDefault();
});
