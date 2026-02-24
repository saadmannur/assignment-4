let interviewList = [];
let rejectedList = [];

let totalCount = document.getElementById('total')
let interviewCount = document.getElementById('interview')
let rejectedCount = document.getElementById('rejected')

// button elements
const allBtn = document.getElementById('all-btn')
const interviewBtn = document.getElementById('interview-btn')
const rejectedBtn = document.getElementById('rejected-btn')

const cardContainer = document.getElementById('card-container')
console.log(cardContainer.children.length)

function calculate() {
    totalCount.innerText = cardContainer.children.length
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
}
calculate()

function toggleStyle(id) {
    console.log('click', id)
    allBtn.classList.remove('btn-accent')
    interviewBtn.classList.remove('btn-accent', 'btn-outline')
    rejectedBtn.classList.remove('btn-accent', 'btn-outline')

    allBtn.classList.add('btn-outline', 'btn-accent')
    interviewBtn.classList.add('btn-outline', 'btn-accent')
    rejectedBtn.classList.add('btn-outline', 'btn-accent')

    const selected = document.getElementById(id)
    selected.classList.add('btn-accent')
    selected.classList.remove('btn-outline')

    if (id == 'interview-btn') {
        cardContainer.classList.add('hidden')
        interviewContainer.classList.remove('hidden')
        rejectedContainer.classList.add('hidden')
    } else if (id == 'all-btn') {
        interviewContainer.classList.add('hidden')
        rejectedContainer.classList.add('hidden')
        cardContainer.classList.remove('hidden')
    } else if (id == 'rejected-btn') {
        cardContainer.classList.add('hidden')
        interviewContainer.classList.add('hidden')
        rejectedContainer.classList.remove('hidden')
    }
}

const mainContainer = document.getElementById('main-container')
mainContainer.addEventListener('click', function (event) {

    console.log(event.target.classList.contains('interviewBtn'))
    if (event.target.classList.contains('interviewBtn')) {
        const parentNode = event.target.parentNode.parentNode
        const info1 = parentNode.querySelector('.info-1').innerText
        const info2 = parentNode.querySelector('.info-2').innerText
        const info3 = parentNode.querySelector('.info-3').innerText
        const info4 = parentNode.querySelector('.info-4').innerText
        const info5 = parentNode.querySelector('.info-5').innerText

        const cardInfo = {
            info1,
            info2,
            info3,
            info4,
            info5
        }

        const jobExist = interviewList.find(item => item.info1 === cardInfo.info1)
        parentNode.querySelector('.info-4').innerText = 'Interview'

        if (!jobExist) {
            interviewList.push(cardInfo)
            console.log(interviewList)
        }
        renderInterview()
        calculate()

    }

})

const interviewContainer = document.getElementById('interview-container')
function renderInterview() {
    interviewContainer.innerHTML = ''
    for (let interview of interviewList) {
        console.log(interview)
        let div = document.createElement('div')
        div.className = 'bg-base-100 p-10 space-y-6 rounded-xl'
        div.innerHTML = `
                <div class=" job-info flex justify-between">
                    <div>
                        <h2 class="info-1 text-2xl font-bold py-2">Mobile First Corp</h2>
                        <p class="info-2 text-gray-500">React Native Developer</p>
                    </div>
                    <div class="">
                        <button class="border w-[40px] h-[40px] text-center rounded-full"><i
                                class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>
                <p class="info-3 text-gray-500 job-info-2" >Remote
                    •
                    Full-time
                    •
                    $130,000 - $175,000</p>
                <div class="job-info-3">
                    <div id="status-div" class="w-32 h-10 bg-base-300 rounded-sm">
                        <p id="status" class="info-4 text-center p-2">NOT APPLIED</p>
                    </div>
                    <p class="info-5 text-gray-500">Build cross-platform mobile applications using React Native. Work on
                        products used
                        by millions of users worldwide.</p>
                </div>
                <div class="space-x-2 job-info-4">
                    <button onclick="addBadgeE()" id="interview-btn-1" class="btn btn-success btn-outline rounded-md">Interview</button>
                    <button onclick="addBadgeR()" id="rejected-btn-1" class="btn btn-error btn-outline rounded-md">Rejected</button>
                </div>
        `
        interviewContainer.appendChild(div)
    }
}

// rejected related work
mainContainer.addEventListener('click', function (event) {
    if (event.target.classList.contains('rejectedBtn')) {
        const parentNode = event.target.parentNode.parentNode
        const info1 = parentNode.querySelector('.info-1').innerText
        const info2 = parentNode.querySelector('.info-2').innerText
        const info3 = parentNode.querySelector('.info-3').innerText
        const info4 = parentNode.querySelector('.info-4').innerText
        const info5 = parentNode.querySelector('.info-5').innerText

        const cardInfo = {
            info1,
            info2,
            info3,
            info4,
            info5
        }

        const jobExist = rejectedList.find(item => item.info1 === cardInfo.info1)
        parentNode.querySelector('.info-4').innerText = 'Interview'

        if (!jobExist) {
            rejectedList.push(cardInfo)
            console.log(rejectedList)
        }
        renderRejected()
        calculate()

    }
})
const rejectedContainer = document.getElementById('rejected-container')
function renderRejected() {
    rejectedContainer.innerHTML = ''
    for (let rejected of rejectedList) {
        console.log(rejected)
        let div = document.createElement('div')
        div.className = 'bg-base-100 p-10 space-y-6 rounded-xl'
        div.innerHTML = `
                <div class=" job-info flex justify-between">
                    <div>
                        <h2 class="info-1 text-2xl font-bold py-2">Mobile First Corp</h2>
                        <p class="info-2 text-gray-500">React Native Developer</p>
                    </div>
                    <div class="">
                        <button class="border w-[40px] h-[40px] text-center rounded-full"><i
                                class="fa-solid fa-trash-can"></i></button>
                    </div>
                </div>
                <p class="info-3 text-gray-500 job-info-2" >Remote
                    •
                    Full-time
                    •
                    $130,000 - $175,000</p>
                <div class="job-info-3">
                    <div id="status-div" class="w-32 h-10 bg-base-300 rounded-sm">
                        <p id="status" class="info-4 text-center p-2">NOT APPLIED</p>
                    </div>
                    <p class="info-5 text-gray-500">Build cross-platform mobile applications using React Native. Work on
                        products used
                        by millions of users worldwide.</p>
                </div>
                <div class="space-x-2 job-info-4">
                    <button onclick="addBadgeE()" id="interview-btn-1" class="btn btn-success btn-outline rounded-md">Interview</button>
                    <button onclick="addBadgeR()" id="rejected-btn-1" class="btn btn-error btn-outline rounded-md">Rejected</button>
                </div>
        `
        rejectedContainer.appendChild(div)
    }
}



