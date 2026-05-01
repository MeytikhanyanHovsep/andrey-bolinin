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
    selectPopUpField(0)

    const plans = {
        st: {
            title: "Standart",
            price: 70000,
            discount: 10000,
        },
        pr: {
            title: "Premium",
            price: 150000,
            discount: 10000,
        },
        bs: {
            title: "Business",
            price: 250000,
            discount: 10000,
        }
    }

    const popUpTitle = document.getElementById("popUpTitle")
    popUpTitle.innerHTML = `${plans[type].title} <span>Тариф</span>`


    const priceTexts = document.getElementsByClassName("price-textes")[0]

    let price = plans[type].price.toLocaleString('fi-FI')
    let discount = plans[type].discount.toLocaleString('fi-FI')

    let total = (plans[type].price - plans[type].discount).toLocaleString('fi-FI')

    priceTexts.innerHTML = `
                    <p>
                        Стоимость <span>${price} руб</span>
                    </p>
                    <p>
                        Скидка <span>-${discount} руб</span>
                    </p>
                    <p>
                        Итого <span>${total} руб</span>
                    </p>
    `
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
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-1.jpg",
    video: "IC4svFeaf-A"
}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-2.jpg",
    video: "IC4svFeaf-"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-3.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-4.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-5.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-6.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-7.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-8.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-9.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-10.jpg",
    video: "IC4svFeaf-A"

}, {
    userImg: "avatar-1.png",
    name: "Ледовский Никита",
    link: "@petuhhh",
    texts: ["Проходил обучение в PHP School и остался очень доволен. Программа оказалась намного глубже, чем я ожидал: от основ PHP и ООП до фреймворков, работы с базами данных реальных паттернов проектирования. ", "Особенно понравилось, что каждый модуль сопровождался практическими задачами, а не просто теорией — уже через пару недель я начал писать небольшие, но рабочие проекты."],
    mainImage: "int-11.jpg",
    video: "IC4svFeaf-A"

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
                                <p>${e.link}</p>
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
                        <img src="./images/reviews/${e.mainImage}" />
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

    const prices = document.getElementsByClassName("price-textes")[0]
    prices.style.display = "none"

    if (ind == 1) {
        prices.style.display = "flex"
    }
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

