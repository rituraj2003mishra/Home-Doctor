// Data: Mock Doctors
const doctors = [
    { 
        id: 1, 
        name: "Dr. Anjali Verma", 
        specialty: "General Physician", 
        hospital: "City Care Clinic, Delhi", 
        offlineFee: 300, 
        videoFee: 100,
        currentToken: 12, 
        isLive: true, 
        image: "https://ui-avatars.com/api/?name=Anjali+Verma&background=e8f5e9&color=2e7d32" 
    },
    { 
        id: 2, 
        name: "Dr. Rajesh K.", 
        specialty: "Dermatologist", 
        hospital: "Skin Glow Center", 
        offlineFee: 400, 
        videoFee: 120,
        currentToken: 4, 
        isLive: true, 
        image: "https://ui-avatars.com/api/?name=Rajesh+K&background=fff3e0&color=ef6c00" 
    },
    { 
        id: 3, 
        name: "Dr. Sarah Smith", 
        specialty: "Pediatrician", 
        hospital: "Little Hearts", 
        offlineFee: 200, 
        videoFee: 50,
        currentToken: 0, 
        isLive: false, 
        image: "https://ui-avatars.com/api/?name=Sarah+Smith&background=f3e5f5&color=7b1fa2" 
    }
];

// ----------------------------------------------------
// PAGE: Find Doctors
// ----------------------------------------------------
if (document.getElementById('doctor-grid')) {
    const grid = document.getElementById('doctor-grid');
    
    doctors.forEach(doc => {
        const liveBadge = doc.isLive 
            ? `<span class="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1"><span class="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse"></span> LIVE</span>` 
            : `<span class="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded-full">OFFLINE</span>`;
        
        const btnState = doc.isLive ? '' : 'disabled class="opacity-50 cursor-not-allowed"';

        const card = `
            <div class="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all group">
                <div class="flex justify-between items-start mb-4">
                    <div class="flex gap-4">
                        <img src="${doc.image}" class="w-14 h-14 rounded-full border border-gray-100">
                        <div>
                            <h3 class="font-bold text-gray-900 group-hover:text-blue-600 transition">${doc.name}</h3>
                            <p class="text-sm text-gray-500">${doc.specialty}</p>
                            <p class="text-xs text-gray-400 mt-1"><i class="fa-solid fa-location-dot"></i> ${doc.hospital}</p>
                        </div>
                    </div>
                    ${liveBadge}
                </div>
                
                <div class="flex gap-2 mb-4 text-sm">
                    <div class="flex-1 bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                        <span class="block text-gray-400 text-xs uppercase font-bold">Token</span>
                        <span class="block font-bold text-gray-900 text-xl">${doc.isLive ? '#' + doc.currentToken : '-'}</span>
                    </div>
                     <div class="flex-1 bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                        <span class="block text-gray-400 text-xs uppercase font-bold">Offline</span>
                        <span class="block font-bold text-gray-900 text-lg">₹${doc.offlineFee}</span>
                    </div>
                </div>

                <div class="grid grid-cols-2 gap-2">
                    <button ${btnState} onclick="openBookingModal(${doc.id})" class="bg-blue-600 text-white py-2.5 rounded-xl font-medium text-sm hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                        Book Token
                    </button>
                    <button ${btnState} class="bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-medium text-sm hover:bg-gray-50 transition">
                        Video (₹${doc.videoFee})
                    </button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

// ----------------------------------------------------
// LOGIC: Booking Modal
// ----------------------------------------------------
let selectedDoc = null;

function openBookingModal(id) {
    selectedDoc = doctors.find(d => d.id === id);
    if (!selectedDoc) return;

    document.getElementById('modal-doc-name').innerText = selectedDoc.name;
    document.getElementById('modal-doc-spec').innerText = selectedDoc.specialty;
    document.getElementById('modal-live-token').innerText = selectedDoc.currentToken;
    document.getElementById('live-counter').innerText = selectedDoc.currentToken;
    
    // Reset Views
    document.getElementById('booking-options').classList.remove('hidden');
    document.getElementById('booking-success').classList.add('hidden');
    
    document.getElementById('booking-modal').classList.remove('hidden');
}

function closeModal() {
    document.getElementById('booking-modal').classList.add('hidden');
}

function confirmBooking() {
    const btn = document.querySelector('#booking-options button');
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
    
    setTimeout(() => {
        document.getElementById('booking-options').classList.add('hidden');
        document.getElementById('booking-success').classList.remove('hidden');
        document.getElementById('user-token').innerText = selectedDoc.currentToken + 6; // Simulating user is 6th in line
        btn.innerHTML = 'Confirm & Pay'; // Reset for next time
    }, 1500);
}

// Hackathon Demo Trick: Click to advance the queue numbers
function simulateQueueMovement() {
    let current = parseInt(document.getElementById('live-counter').innerText);
    current++;
    document.getElementById('live-counter').innerText = current;
    
    // Visual Pulse
    const counter = document.getElementById('live-counter');
    counter.classList.add('text-green-300');
    setTimeout(() => counter.classList.remove('text-green-300'), 200);
}


// ----------------------------------------------------
// PAGE: Report Analysis
// ----------------------------------------------------
function handleFileUpload() {
    const empty = document.getElementById('state-empty');
    const scanning = document.getElementById('state-scanning');
    const result = document.getElementById('state-result');

    // 1. Show Scanning
    empty.classList.add('hidden');
    scanning.classList.remove('hidden');
    
    // 2. Wait 3 seconds then show Result
    setTimeout(() => {
        scanning.classList.add('hidden');
        result.classList.remove('hidden');
    }, 3000);
}

// Drag & Drop Visuals
const dropZone = document.getElementById('drop-zone');
if (dropZone) {
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-active');
    });
    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-active');
    });
    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-active');
        handleFileUpload();
    });
}