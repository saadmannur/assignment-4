function addBadgeR() {
    const statusDiv = document.getElementById('status-div')
    const status = document.getElementById('status')
    status.innerText = 'Rejected'
    statusDiv.classList.remove('bg-green-400')
    statusDiv.classList.add('bg-red-400')
    status.classList.add('font-bold')
}

function addBadgeE() {
    const statusDiv = document.getElementById('status-div')
    const status = document.getElementById('status')
    status.innerText = 'Interview'
    statusDiv.classList.remove('bg-red-400')
    statusDiv.classList.add('bg-green-400')
    status.classList.add('font-bold')
}

// // interview
// function addToInterview(){
//     const interviewContainer = document.getElementById('interview-container')
//     const newHistory = document.createElement('div')
//     newHistory.innerHTML = `
//      <div id="job-card-1" class="card-1 bg-base-100 p-10 space-y-6 rounded-xl">
//                 <div class="flex justify-between">
//                     <div>
//                         <h2 class="text-2xl font-bold py-2">Mobile First Corp</h2>
//                         <p class="text-gray-500">React Native Developer</p>
//                     </div>
//                     <div class="">
//                         <button class="border w-[40px] h-[40px] text-center rounded-full"><i
//                                 class="fa-solid fa-trash-can"></i></button>
//                     </div>
//                 </div>
//                 <p class="text-gray-500">Remote
//                     •
//                     Full-time
//                     •
//                     $130,000 - $175,000</p>
//                 <div>
//                     <div id="status-div" class="w-32 h-10 bg-base-300 rounded-sm">
//                         <p id="status" class="text-center p-2">NOT APPLIED</p>
//                     </div>
//                     <p class="text-gray-500">Build cross-platform mobile applications using React Native. Work on
//                         products used
//                         by millions of users worldwide.</p>
//                 </div>
//                 <div class="space-x-2">
//                     <button onclick="addBadgeE()" id="interview-btn-1" class="btn btn-success btn-outline rounded-md">Interview</button>
//                     <button onclick="addBadgeR()" id="rejected-btn-1" class="btn btn-error btn-outline rounded-md">Rejected</button>
//                 </div>
//             </div>

//     `
//     interviewContainer.append(newHistory)

// }

// // rejected
// function addToRejected(){
//     const rejectedContainer = document.getElementById('rejected-container')
//     const newHistory = document.createElement('div')
//     newHistory.innerHTML = `
//      <div id="job-card-1" class="card-1 bg-base-100 p-10 space-y-6 rounded-xl">
//                 <div class="flex justify-between">
//                     <div>
//                         <h2 class="text-2xl font-bold py-2">Mobile First Corp</h2>
//                         <p class="text-gray-500">React Native Developer</p>
//                     </div>
//                     <div class="">
//                         <button class="border w-[40px] h-[40px] text-center rounded-full"><i
//                                 class="fa-solid fa-trash-can"></i></button>
//                     </div>
//                 </div>
//                 <p class="text-gray-500">Remote
//                     •
//                     Full-time
//                     •
//                     $130,000 - $175,000</p>
//                 <div>
//                     <div id="status-div" class="w-32 h-10 bg-base-300 rounded-sm">
//                         <p id="status" class="text-center p-2">NOT APPLIED</p>
//                     </div>
//                     <p class="text-gray-500">Build cross-platform mobile applications using React Native. Work on
//                         products used
//                         by millions of users worldwide.</p>
//                 </div>
//                 <div class="space-x-2">
//                     <button onclick="addBadgeE()" id="interview-btn-1" class="btn btn-success btn-outline rounded-md">Interview</button>
//                     <button onclick="addBadgeR()" id="rejected-btn-1" class="btn btn-error btn-outline rounded-md">Rejected</button>
//                 </div>
//             </div>

//     `
//     rejectedContainer.append(newHistory)

// }

