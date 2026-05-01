let faq = { 1: false, 2: false, 3: false, 4: false }


function setFaqItem(ind) {
    let text = document.getElementsByClassName("faq-open-" + ind)[0]
    let btn = document.getElementsByClassName("faq-btn-" + ind)[0]

    text.classList.toggle("open-faq-text")
    btn.classList.toggle("close-faq-btn")

    faq[ind] = !faq[ind]
}

function setPopUp(type = "st") {
    popUp.classList.toggle("active-pop-up")


}

function setMenu() {
    mobMenu.classList.toggle("mb-open")
}

var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },
    navigation: {
        nextEl: ".swiper-next",
        prevEl: ".swiper-prev",
    },
});

const swiperIndText = document.getElementsByClassName("swiper-pagination")[0]


const reviews = [{
    userImg: "nikita.png",
    name: "Ледовский Никита",
    link: "@lednick",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-1.jpg",
    video: "FFWUwqT7XDU"
}, {
    userImg: "ivan.png",
    name: "Иван Данчишын",
    link: "@lednick",
    texts: ["А если я не попробую и упущу свой шанс, было страшно, было сложно. Вкалывал несколько месяцев за границей, чтобы оплатить обучение. 3 месяца я вкалывал, если у тебя есть большое желание - у тебя все получится"],
    mainImage: "int-3.jpg",
    video: "AZ1j3Av7XR8"
}, {
    userImg: "anton.png",
    name: "Антон Кутовой",
    link: "@lednick",
    texts: ["Пришел на обучение т.к. всегда была интересна тема ИТ, не было цели найти работу, но прошел всю программу до конца и даже устроился на стажировку в компанию, спасибо большое менторам за поддержку и переданные навыки"],
    mainImage: "int-4.jpg",
    video: "QvJTQh1PrZg"
}, {
    userImg: "mihail.png",
    name: "Михаил Абросимов",
    link: "@lednick",
    texts: ["Проходил обучение в PHP School. Сам по профессиии бизнес-аналитик, но важно было расширить понимание того как с ТЗ работают разработчики. Указанных целей достиг, спасибо большое"],
    mainImage: "int-5.jpg",
    video: "8IXcmDhF-6o"
}, {
    userImg: "igor.png",
    name: "Игорь Бондаренко",
    link: "@lednick",
    texts: ["Пришел на обучение будучи сисадмином, в разработке ничего не понимал, хоть и был айтишником. За 4 мес удалось разобраться в деталях и перестроить мозги на веб-разработку, через еще некоторое время получил оффер в своей компании и перешел с сисдамина на рахработчика, спасибо большое менторам за поддержку!"],
    mainImage: "int-6.jpg",
    video: "Gp2XTV1cZps"
}, {
    userImg: "felix.png",
    name: "Феликс Послушной",
    link: "@lednick",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-7.jpg",
    video: "vMZN_NaC0V0"
}, {
    userImg: "andreypetrik.png",
    name: "Андрей Петрик",
    link: "@lednick",
    texts: ["Пришел на обучение уже во взрослом возрасте, достаточно быстро врубился в веб-разработку и начал писать проекты, далее начался этап собеседований - после которого я получил несколько офферов, принял один из них и начал зарабатывать первые деньги"],
    mainImage: "int-8.jpg",
    video: "XKry73BBTmM"
}, {
    userImg: "eduard.png",
    name: "Эдуард Выскребцов",
    link: "@lednick",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-9.jpg",
    video: "6UH1069SSyc"
}, {
    userImg: "andreytrashkalev.png",
    name: "Андрей Трашкалев",
    link: "@lednick",
    texts: ["Проходил обучение по ИТ не первый раз, до этого курсы не давали результата. Само по профессии оператор, но со временем надоело быть все время в разьездах. На других курсах было мало практики и мало внимания менторов, в PHP School получил все то что искал, благодарю!"],
    mainImage: "int-10.jpg",
    video: "vSALB4tFYpI"
}, {
    userImg: "max.png",
    name: "Максим Якубенко",
    link: "@cryoooo",
    texts: ["Пришел на обучение в PHP School в 19 лет. Было сложно, т.к. слабо верил в свои силы, но делал то что говорили менторы и шел по процессу не сливаясь. В итоге все получилось, попал на первый проект и начала зарабатывать свои первые деньги"],
    mainImage: "int-11.jpg",
    video: "iB7A1kWJt6Y"
}]

function createReviews() {
    swiperItems.innerHTML = ''

    let newItems = ""
    reviews.forEach((e, i) => {
        let text = ''

        e.texts.forEach((el) => {
            text += `<p>${el}</p>`
        })

        newItems += `
            <div class="swiper-slide">
                    <div class="block-9-user">
                        <div>
                            <img class="user-av" src="./images/reviews/${e.userImg}" />
                            <div class="user-info">
                                <p>${e.name}</p>
<!--                                <p>${e.link}</p>-->
                                <div class="stars">
                                    <div><img src="./images/icons/white-star.svg" /></div>
                                    <div><img src="./images/icons/white-star.svg" /></div>
                                    <div><img src="./images/icons/white-star.svg" /></div>
                                    <div><img src="./images/icons/white-star.svg" /></div>
                                    <div><img src="./images/icons/white-star.svg" /></div>
                                </div>
                            </div>
                        </div>

                       ${text}
                        <img onclick="setModalVideo('${e.video}')" src="./images/reviews/${e.mainImage}" />
                    </div>
                </div>
        `
    })

    swiperItems.innerHTML = newItems
}

createReviews()



function selectPopUpField(ind) {
    const elements = document.getElementsByClassName("pop-up-field")

    for (let i = 0; i < elements.length; i++) {
        elements[i].classList.remove("pop-up-selected")
    }

    if (ind < 2) {
        document.getElementsByClassName("calculator")[0].classList.add("hidden")
    } else {
        document.getElementsByClassName("calculator")[0].classList.remove("hidden")
    }

    elements[ind].classList.add("pop-up-selected")
}

const links = [...document.getElementsByClassName('mb-link')]


links.forEach((e) => {
    e.addEventListener("click", () => {
        setMenu(false)
    })
})

const rangeValues = [3, 4, 6, 9, 10, 12, 15, 18, 24, 28, 30, 36]

const rangeValueText = document.getElementById("rangeValueText")

const prices = [21008, 15957, 10870, 7524, 6857, 5814, 4848, 4177, 3356, 3005, 2865, 2545]
rangeInp.addEventListener("input", (e) => {
    setPrice(null, e.target.value)
})

function changePrice(ind) {
    rangeValueText.innerText = rangeValues[ind] + " месяцев"
    rangeInp.value = ind
}


function setPrice(num, ind2) {
    const priceText = document.getElementById("priceText")
    let ind = prices.indexOf(+priceText.innerText.split(" ")[0])
    let newInd = num == null ? ind2 : num + ind
    if (newInd < prices.length && newInd > -1) {

        changePrice(newInd)

        priceText.innerText = prices[newInd] + " руб"

        priceUpButton.classList.remove("blur-price-btn")
        priceDownButton.classList.remove("blur-price-btn")

        if (newInd == 0) {
            priceDownButton.classList.add("blur-price-btn")

        }

        if (newInd == prices.length - 1) {
            priceUpButton.classList.add("blur-price-btn")
        }

    }
}

const modalVideo = document.getElementById("modalVideo")
const videoBox = document.getElementById("videoBox")
function setModalVideo(url) {
    modalVideo.classList.toggle("active-video-modal")
    console.log(videoBox)
    if (url)
        videoBox.setAttribute("src", "https://www.youtube.com/embed/" + url)
}