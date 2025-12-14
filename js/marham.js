// ========================================
// MARHAM.PK CLONE - JAVASCRIPT
// ========================================

// Doctor Data - Extended for Load More functionality
const allDoctors = [
    // Psychiatrists
    {
        name: "Dr. Arooj Fatima",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, Consultant Psychiatrist MD, CPD (Child & Adolescent Mental Health), Certified Geriatric Psychiatrist (APPNA), Member of European Psychiatric Association",
        reviews: 1137,
        experience: "9 Yrs",
        satisfaction: "97%",
        fee: 3000,
        availableTime: "morning",
        tags: ["OCD", "Drug Addiction", "ADHD", "Stress Management"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,000", isVideo: true, isFastConfirm: true },
            { name: "Iqra Medical Complex (Ext), Johar Town", available: "Available Tomorrow", price: "Rs. 3,000", isVideo: false, isFastConfirm: false },
            { name: "Ihsan Mumtaz Hospital, Johar Town", available: "Available Tomorrow", price: "Rs. 3,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Huma Aslam",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, MCPS (Psychiatry)",
        reviews: 1648,
        experience: "15 Yrs",
        satisfaction: "99%",
        fee: 5000,
        availableTime: "afternoon",
        tags: ["Depression", "Marriage Counseling", "Schizophrenia"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 5,000", isVideo: true, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Ammar Jamshed",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "Consultant MBBS MRC Psych CCT UK PG Certificate UK",
        reviews: 28,
        experience: "14 Yrs",
        satisfaction: "100%",
        fee: 3000,
        availableTime: "evening",
        tags: ["Anxiety", "Depression", "OCD", "Bipolar Disorder"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,000", isVideo: true, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Fatima Rizwan",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, FCPS (Psychiatry), Fellowship in Child Psychiatry",
        reviews: 892,
        experience: "12 Yrs",
        satisfaction: "98%",
        fee: 4000,
        availableTime: "morning",
        tags: ["Child Psychiatry", "PTSD", "Anxiety Disorders", "Sleep Disorders"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,000", isVideo: true, isFastConfirm: true },
            { name: "Shaukat Khanum Hospital", available: "Available Tomorrow", price: "Rs. 4,500", isVideo: false, isFastConfirm: false }
        ]
    },
    // Dermatologists
    {
        name: "Dr. Ayesha Siddiqui",
        image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop&crop=face",
        specialty: "Dermatologist",
        qualifications: "MBBS, FCPS (Dermatology), Fellow American Academy of Dermatology",
        reviews: 2341,
        experience: "16 Yrs",
        satisfaction: "98%",
        fee: 3500,
        availableTime: "morning",
        tags: ["Acne Treatment", "Skin Whitening", "Hair Loss", "Eczema"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,500", isVideo: true, isFastConfirm: true },
            { name: "Hameed Latif Hospital", available: "Available Tomorrow", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Farhan Ahmed",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Dermatologist",
        qualifications: "MBBS, MD (Dermatology), Diploma in Cosmetic Dermatology",
        reviews: 1876,
        experience: "12 Yrs",
        satisfaction: "97%",
        fee: 2500,
        availableTime: "afternoon",
        tags: ["Psoriasis", "Vitiligo", "Laser Treatment", "Anti-Aging"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 2,500", isVideo: true, isFastConfirm: false },
            { name: "Doctors Hospital Lahore", available: "Available Today", price: "Rs. 3,000", isVideo: false, isFastConfirm: true }
        ]
    },
    {
        name: "Dr. Sana Rashid",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
        specialty: "Dermatologist",
        qualifications: "MBBS, MCPS (Dermatology)",
        reviews: 945,
        experience: "8 Yrs",
        satisfaction: "96%",
        fee: 2000,
        availableTime: "evening",
        tags: ["Acne Scars", "Pigmentation", "Botox", "Fillers"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 2,000", isVideo: true, isFastConfirm: true }
        ]
    },
    // Gynecologists
    {
        name: "Dr. Farah Naz",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
        specialty: "Gynecologist",
        qualifications: "MBBS, FCPS (Obstetrics & Gynecology), Fellow Maternal-Fetal Medicine",
        reviews: 3245,
        experience: "20 Yrs",
        satisfaction: "99%",
        fee: 4000,
        availableTime: "morning",
        tags: ["High-Risk Pregnancy", "Infertility", "PCOS", "C-Section"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,000", isVideo: true, isFastConfirm: true },
            { name: "Fatima Memorial Hospital", available: "Available Today", price: "Rs. 4,500", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Rabia Khalid",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face",
        specialty: "Gynecologist",
        qualifications: "MBBS, MRCOG (UK), Diploma in Reproductive Medicine",
        reviews: 2156,
        experience: "15 Yrs",
        satisfaction: "98%",
        fee: 3500,
        availableTime: "afternoon",
        tags: ["IVF", "Laparoscopic Surgery", "Menstrual Disorders", "Endometriosis"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 3,500", isVideo: true, isFastConfirm: false },
            { name: "Shaukat Khanum Hospital", available: "Available Tomorrow", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Amna Tariq",
        image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop&crop=face",
        specialty: "Gynecologist",
        qualifications: "MBBS, FCPS (Gynecology)",
        reviews: 1423,
        experience: "11 Yrs",
        satisfaction: "97%",
        fee: 2500,
        availableTime: "evening",
        tags: ["Pregnancy Care", "Normal Delivery", "Ultrasound", "Family Planning"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 2,500", isVideo: true, isFastConfirm: true }
        ]
    },
    // Cardiologists
    {
        name: "Dr. Imran Malik",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Cardiologist",
        qualifications: "MBBS, FCPS (Cardiology), Fellow Interventional Cardiology (USA)",
        reviews: 1876,
        experience: "18 Yrs",
        satisfaction: "99%",
        fee: 5000,
        availableTime: "morning",
        tags: ["Angioplasty", "Heart Attack", "Hypertension", "Arrhythmia"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 5,000", isVideo: true, isFastConfirm: false },
            { name: "Punjab Institute of Cardiology", available: "Available Tomorrow", price: "Rs. 5,500", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Asad Hussain",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Cardiologist",
        qualifications: "MBBS, MD Cardiology, Fellowship Echo (Germany)",
        reviews: 1234,
        experience: "14 Yrs",
        satisfaction: "98%",
        fee: 4000,
        availableTime: "afternoon",
        tags: ["Heart Failure", "Valve Disease", "ECG", "Stress Test"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,000", isVideo: true, isFastConfirm: true },
            { name: "CMH Lahore", available: "Available Tomorrow", price: "Rs. 4,500", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Nadia Khan",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
        specialty: "Cardiologist",
        qualifications: "MBBS, MRCP (Cardiology), FCPS",
        reviews: 987,
        experience: "10 Yrs",
        satisfaction: "96%",
        fee: 3000,
        availableTime: "evening",
        tags: ["Chest Pain", "Cholesterol", "Pacemaker", "Heart Checkup"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 3,000", isVideo: true, isFastConfirm: true }
        ]
    },
    // Orthopedic Surgeons
    {
        name: "Dr. Kashif Iqbal",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Orthopedic Surgeon",
        qualifications: "MBBS, FCPS (Orthopedics), Fellow Joint Replacement (UK)",
        reviews: 1567,
        experience: "17 Yrs",
        satisfaction: "98%",
        fee: 4500,
        availableTime: "morning",
        tags: ["Knee Replacement", "Hip Surgery", "Sports Injury", "Fractures"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,500", isVideo: true, isFastConfirm: false },
            { name: "Doctors Hospital Lahore", available: "Available Tomorrow", price: "Rs. 5,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Salman Shah",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Orthopedic Surgeon",
        qualifications: "MBBS, MS (Orthopedics), Fellowship Spine Surgery",
        reviews: 1123,
        experience: "13 Yrs",
        satisfaction: "97%",
        fee: 3500,
        availableTime: "afternoon",
        tags: ["Back Pain", "Disc Problem", "Spine Surgery", "Arthritis"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,500", isVideo: true, isFastConfirm: true },
            { name: "Shaukat Khanum Hospital", available: "Available Tomorrow", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    // Neurologists
    {
        name: "Dr. Ahmed Raza",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Neurologist",
        qualifications: "MBBS, FCPS (Neurology), Fellowship Movement Disorders (USA)",
        reviews: 1789,
        experience: "16 Yrs",
        satisfaction: "98%",
        fee: 4500,
        availableTime: "morning",
        tags: ["Epilepsy", "Stroke", "Parkinson's", "Multiple Sclerosis"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,500", isVideo: true, isFastConfirm: true },
            { name: "Lahore General Hospital", available: "Available Tomorrow", price: "Rs. 5,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Shazia Parveen",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
        specialty: "Neurologist",
        qualifications: "MBBS, MD Neurology, Diploma in Clinical Neurology (UK)",
        reviews: 1234,
        experience: "12 Yrs",
        satisfaction: "97%",
        fee: 3500,
        availableTime: "afternoon",
        tags: ["Migraine", "Headaches", "Nerve Pain", "Memory Loss"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 3,500", isVideo: true, isFastConfirm: false },
            { name: "Aga Khan Hospital", available: "Available Tomorrow", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Bilal Hussain",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Neurologist",
        qualifications: "MBBS, MRCP (Neurology)",
        reviews: 876,
        experience: "9 Yrs",
        satisfaction: "95%",
        fee: 2500,
        availableTime: "evening",
        tags: ["Vertigo", "Numbness", "Brain Tumor", "EEG"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 2,500", isVideo: true, isFastConfirm: true }
        ]
    },
    // More Psychiatrists
    {
        name: "Dr. Ahmed Khan",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, MD Psychiatry, Fellow American Psychiatric Association",
        reviews: 456,
        experience: "20 Yrs",
        satisfaction: "96%",
        fee: 3500,
        availableTime: "afternoon",
        tags: ["Addiction Medicine", "Geriatric Psychiatry", "Mood Disorders"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,500", isVideo: true, isFastConfirm: false },
            { name: "CMH Lahore", available: "Available Today", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Sarah Malik",
        image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, MRCPsych (UK), Diploma in CBT",
        reviews: 723,
        experience: "11 Yrs",
        satisfaction: "97%",
        fee: 3500,
        availableTime: "evening",
        tags: ["CBT", "Panic Disorder", "Social Anxiety", "Phobias"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,500", isVideo: true, isFastConfirm: true },
            { name: "Doctors Hospital Lahore", available: "Available Tomorrow", price: "Rs. 4,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Zainab Hassan",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, FCPS (Psychiatry)",
        reviews: 234,
        experience: "8 Yrs",
        satisfaction: "95%",
        fee: 2500,
        availableTime: "night",
        tags: ["Anxiety", "Stress", "Insomnia"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 2,500", isVideo: true, isFastConfirm: true }
        ]
    },
    {
        name: "Dr. Ali Raza",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, Diploma in Psychiatry",
        reviews: 567,
        experience: "10 Yrs",
        satisfaction: "94%",
        fee: 2000,
        availableTime: "morning",
        tags: ["Depression", "Anxiety", "OCD"],
        locations: [
            { name: "Video Consultation", available: "Available Tomorrow", price: "Rs. 2,000", isVideo: true, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Maria Ahmed",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, MSc Psychiatry",
        reviews: 345,
        experience: "7 Yrs",
        satisfaction: "96%",
        fee: 1500,
        availableTime: "afternoon",
        tags: ["Teen Counseling", "Family Therapy"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 1,500", isVideo: true, isFastConfirm: true }
        ]
    },
    {
        name: "Dr. Kamran Sheikh",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, FCPS, MRCPsych",
        reviews: 890,
        experience: "18 Yrs",
        satisfaction: "98%",
        fee: 4500,
        availableTime: "evening",
        tags: ["Schizophrenia", "Bipolar", "Psychosis"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 4,500", isVideo: true, isFastConfirm: false },
            { name: "Jinnah Hospital", available: "Available Tomorrow", price: "Rs. 5,000", isVideo: false, isFastConfirm: false }
        ]
    },
    {
        name: "Dr. Sana Tariq",
        image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, PhD Clinical Psychology",
        reviews: 412,
        experience: "9 Yrs",
        satisfaction: "97%",
        fee: 3000,
        availableTime: "morning",
        tags: ["Child Psychology", "Learning Disorders", "ADHD"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 3,000", isVideo: true, isFastConfirm: true }
        ]
    },
    {
        name: "Dr. Usman Ghani",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face",
        specialty: "Psychiatrist",
        qualifications: "MBBS, Diploma Mental Health",
        reviews: 156,
        experience: "5 Yrs",
        satisfaction: "92%",
        fee: 1000,
        availableTime: "night",
        tags: ["Counseling", "Stress Management"],
        locations: [
            { name: "Video Consultation", available: "Available Today", price: "Rs. 1,000", isVideo: true, isFastConfirm: true }
        ]
    }
];

// Forum Questions Data
const forumQuestions = [
    {
        title: "How to deal with anxiety attacks at work?",
        category: "Mental Health",
        answers: 12,
        views: 234,
        time: "2 hours ago"
    },
    {
        title: "Is online therapy as effective as in-person sessions?",
        category: "Mental Health",
        answers: 8,
        views: 156,
        time: "5 hours ago"
    },
    {
        title: "Best sleeping habits to reduce stress?",
        category: "General Health",
        answers: 15,
        views: 345,
        time: "1 day ago"
    },
    {
        title: "How long does it take for antidepressants to work?",
        category: "Mental Health",
        answers: 6,
        views: 189,
        time: "2 days ago"
    },
    {
        title: "Signs that you need to see a psychiatrist",
        category: "Mental Health",
        answers: 20,
        views: 567,
        time: "3 days ago"
    }
];

// State Management
let displayedDoctors = [];
let currentPage = 0;
const doctorsPerPage = 6;
let searchQuery = '';
let specialtyFilter = null;
let activeFilters = {
    pills: new Set(),
    timeslots: [],
    feeRange: null
};

// DOM Elements
const doctorsList = document.getElementById('doctorsList');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMobile = document.getElementById('navMobile');
const chatBtn = document.getElementById('chatBtn');
const chatPopup = document.getElementById('chatPopup');
const chatClose = document.getElementById('chatClose');
const filterPills = document.querySelectorAll('.filter-pill[data-filter]');
const clearFiltersBtn = document.getElementById('clearFilters');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const showingCount = document.getElementById('showingCount');
const totalCount = document.getElementById('totalCount');
const activeFiltersContainer = document.getElementById('activeFilters');
const pageTitle = document.querySelector('.page-title');

// Modal Elements
const forumModal = document.getElementById('forumModal');
const askQuestionModal = document.getElementById('askQuestionModal');
const joinDoctorModal = document.getElementById('joinDoctorModal');
const loginModal = document.getElementById('loginModal');
const doctorProfileModal = document.getElementById('doctorProfileModal');

// ========================================
// UTILITY FUNCTIONS
// ========================================

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

function closeAllDropdowns() {
    document.querySelectorAll('.filter-dropdown-menu').forEach(menu => {
        menu.classList.remove('active');
    });
}

// ========================================
// RENDER FUNCTIONS
// ========================================

function createDoctorCard(doctor) {
    const card = document.createElement('div');
    card.className = 'doctor-card';
    
    const tagsHTML = doctor.tags.map(tag => `<span class="specialty-tag">${tag}</span>`).join('');
    
    const locationsHTML = doctor.locations.map((loc, index) => `
        <div class="location-card ${index === 0 ? 'active' : ''}">
            <div class="location-header">
                ${loc.isVideo ? 
                    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="23 7 16 12 23 17 23 7"/>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                    </svg>` :
                    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>`
                }
                <span class="location-name">${loc.name}</span>
                ${loc.isFastConfirm ? `
                    <span class="fast-confirm">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                        </svg>
                        Fast Confirm
                    </span>
                ` : ''}
            </div>
            <div class="location-available">${loc.available}</div>
            <div class="location-price">${loc.price}</div>
        </div>
    `).join('');

    card.innerHTML = `
        <div class="doctor-main">
            <div class="doctor-info-section">
                <div class="doctor-image">
                    <img src="${doctor.image}" alt="${doctor.name}" loading="lazy">
                </div>
                <div class="doctor-details">
                    <h3 class="doctor-name">${doctor.name}</h3>
                    <div class="verified-badge">
                        <svg viewBox="0 0 24 24">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01" fill="none" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        PMDC Verified
                    </div>
                    <div class="doctor-specialty">${doctor.specialty}</div>
                    <div class="doctor-qualifications">${doctor.qualifications}</div>
                    <div class="doctor-stats doctor-stats-mobile">
                        <div class="stat-item">
                            <span class="stat-label">Reviews</span>
                            <span class="stat-value reviews">${doctor.reviews.toLocaleString()}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Experience</span>
                            <span class="stat-value">${doctor.experience}</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Satisfaction</span>
                            <span class="stat-value">${doctor.satisfaction}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="doctor-stats doctor-stats-desktop">
                <div class="stat-item">
                    <span class="stat-label">Reviews</span>
                    <span class="stat-value reviews">${doctor.reviews.toLocaleString()}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Experience</span>
                    <span class="stat-value">${doctor.experience}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Satisfaction</span>
                    <span class="stat-value">${doctor.satisfaction}</span>
                </div>
            </div>
            <div class="doctor-actions">
                <button class="btn-video-call">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="23 7 16 12 23 17 23 7"/>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                    </svg>
                    Video Call
                </button>
                <button class="btn-view-profile">View Profile</button>
            </div>
        </div>
        <div class="specialty-tags">${tagsHTML}</div>
        <div class="location-cards">${locationsHTML}</div>
    `;
    
    return card;
}

function getFilteredDoctors() {
    let filtered = [...allDoctors];
    
    // Apply specialty filter
    if (specialtyFilter) {
        filtered = filtered.filter(d => d.specialty.toLowerCase() === specialtyFilter.toLowerCase());
    }
    
    // Apply search filter
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        filtered = filtered.filter(d => 
            d.name.toLowerCase().includes(query) ||
            d.specialty.toLowerCase().includes(query) ||
            d.qualifications.toLowerCase().includes(query) ||
            d.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    // Apply pill filters
    if (activeFilters.pills.has('fee500')) {
        filtered = filtered.filter(d => d.fee <= 500);
    }
    if (activeFilters.pills.has('reviewed')) {
        filtered = filtered.sort((a, b) => b.reviews - a.reviews);
    }
    if (activeFilters.pills.has('online')) {
        filtered = filtered.filter(d => d.locations.some(l => l.available.includes('Today')));
    }
    
    // Apply timeslot filter
    if (activeFilters.timeslots.length > 0) {
        filtered = filtered.filter(d => activeFilters.timeslots.includes(d.availableTime));
    }
    
    // Apply fee range filter
    if (activeFilters.feeRange) {
        const [min, max] = activeFilters.feeRange.split('-').map(v => v === '3000+' ? Infinity : parseInt(v));
        if (activeFilters.feeRange === '3000+') {
            filtered = filtered.filter(d => d.fee >= 3000);
        } else {
            filtered = filtered.filter(d => d.fee >= min && d.fee <= max);
        }
    }
    
    return filtered;
}

function renderDoctors(reset = false) {
    if (reset) {
        currentPage = 0;
        doctorsList.innerHTML = '';
        displayedDoctors = [];
    }
    
    const filtered = getFilteredDoctors();
    const start = currentPage * doctorsPerPage;
    const end = start + doctorsPerPage;
    const doctorsToShow = filtered.slice(start, end);
    
    doctorsToShow.forEach((doctor, index) => {
        const card = createDoctorCard(doctor);
        card.style.animationDelay = `${index * 0.1}s`;
        doctorsList.appendChild(card);
        displayedDoctors.push(doctor);
    });
    
    // Update counts
    showingCount.textContent = displayedDoctors.length;
    totalCount.textContent = filtered.length;
    
    // Hide/show load more button
    if (displayedDoctors.length >= filtered.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
    }
    
    currentPage++;
}

function renderActiveFilters() {
    activeFiltersContainer.innerHTML = '';
    
    // Render specialty filter
    if (specialtyFilter) {
        createActiveFilterTag(`Specialty: ${specialtyFilter}`, () => {
            specialtyFilter = null;
            pageTitle.textContent = `${getFilteredDoctors().length} Best Doctors In Lahore`;
            renderActiveFilters();
            renderDoctors(true);
        });
    }
    
    // Render pill filters
    activeFilters.pills.forEach(filter => {
        const filterNames = {
            'near': 'Doctors Near Me',
            'fee500': 'Fee Upto 500',
            'reviewed': 'Top Reviewed',
            'online': 'Online Now'
        };
        createActiveFilterTag(filterNames[filter], () => {
            activeFilters.pills.delete(filter);
            document.querySelector(`[data-filter="${filter}"]`).classList.remove('active');
            renderActiveFilters();
            renderDoctors(true);
        });
    });
    
    // Render timeslot filters
    activeFilters.timeslots.forEach(slot => {
        const slotNames = {
            'morning': 'Morning',
            'afternoon': 'Afternoon',
            'evening': 'Evening',
            'night': 'Night'
        };
        createActiveFilterTag(`Time: ${slotNames[slot]}`, () => {
            activeFilters.timeslots = activeFilters.timeslots.filter(s => s !== slot);
            document.querySelector(`input[value="${slot}"]`).checked = false;
            renderActiveFilters();
            renderDoctors(true);
        });
    });
    
    // Render fee range filter
    if (activeFilters.feeRange) {
        const rangeNames = {
            '0-500': 'Rs. 0 - 500',
            '500-1000': 'Rs. 500 - 1,000',
            '1000-2000': 'Rs. 1,000 - 2,000',
            '2000-3000': 'Rs. 2,000 - 3,000',
            '3000+': 'Rs. 3,000+'
        };
        createActiveFilterTag(`Fee: ${rangeNames[activeFilters.feeRange]}`, () => {
            activeFilters.feeRange = null;
            document.querySelectorAll('input[name="feeRange"]').forEach(r => r.checked = false);
            renderActiveFilters();
            renderDoctors(true);
        });
    }
}

// Function to show doctor profile
function showDoctorProfile(doctor) {
    const content = document.getElementById('doctorProfileContent');
    
    const locationsHTML = doctor.locations.map(loc => `
        <div class="doctor-profile-location">
            <div class="doctor-profile-location-info">
                ${loc.isVideo ? 
                    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="23 7 16 12 23 17 23 7"/>
                        <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                    </svg>` :
                    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>`
                }
                <div>
                    <div class="doctor-profile-location-name">${loc.name}</div>
                    <div class="doctor-profile-location-available">${loc.available}</div>
                </div>
            </div>
            <div class="doctor-profile-location-price">${loc.price}</div>
        </div>
    `).join('');
    
    const tagsHTML = doctor.tags.map(tag => `<span class="doctor-profile-tag">${tag}</span>`).join('');
    
    content.innerHTML = `
        <div class="doctor-profile-header">
            <div class="doctor-profile-image">
                <img src="${doctor.image}" alt="${doctor.name}">
            </div>
            <div class="doctor-profile-info">
                <h3>${doctor.name}</h3>
                <div class="doctor-profile-specialty">${doctor.specialty}</div>
                <div class="doctor-profile-qualifications">${doctor.qualifications}</div>
                <div class="doctor-profile-stats">
                    <div class="doctor-profile-stat">
                        <div class="doctor-profile-stat-value">${doctor.reviews.toLocaleString()}</div>
                        <div class="doctor-profile-stat-label">Reviews</div>
                    </div>
                    <div class="doctor-profile-stat">
                        <div class="doctor-profile-stat-value">${doctor.experience}</div>
                        <div class="doctor-profile-stat-label">Experience</div>
                    </div>
                    <div class="doctor-profile-stat">
                        <div class="doctor-profile-stat-value">${doctor.satisfaction}</div>
                        <div class="doctor-profile-stat-label">Satisfaction</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="doctor-profile-section">
            <h4>Specializations</h4>
            <div class="doctor-profile-tags">${tagsHTML}</div>
        </div>
        
        <div class="doctor-profile-section">
            <h4>Available Locations</h4>
            <div class="doctor-profile-locations">${locationsHTML}</div>
        </div>
        
        <div class="doctor-profile-actions">
            <button class="btn-book" onclick="bookAppointment('${doctor.name}')">Book Appointment</button>
            <button class="btn-video" onclick="startVideoCall('${doctor.name}')">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="23 7 16 12 23 17 23 7"/>
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
                Video Consultation
            </button>
        </div>
    `;
    
    doctorProfileModal.classList.add('active');
}

function bookAppointment(doctorName) {
    doctorProfileModal.classList.remove('active');
    showToast(`Booking appointment with ${doctorName}...`);
}

function startVideoCall(doctorName) {
    doctorProfileModal.classList.remove('active');
    showToast(`Starting video call with ${doctorName}...`);
}

// Filter by specialty
function filterBySpecialty(specialty) {
    specialtyFilter = specialty;
    const filtered = getFilteredDoctors();
    pageTitle.textContent = `${filtered.length} Best ${specialty}s In Lahore`;
    renderActiveFilters();
    renderDoctors(true);
    showToast(`Showing ${specialty}s`);
}

function createActiveFilterTag(text, onRemove) {
    const tag = document.createElement('div');
    tag.className = 'active-filter-tag';
    tag.innerHTML = `
        ${text}
        <button>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>
    `;
    tag.querySelector('button').addEventListener('click', onRemove);
    activeFiltersContainer.appendChild(tag);
}

function renderForumQuestions() {
    const container = document.getElementById('forumQuestions');
    container.innerHTML = forumQuestions.map(q => `
        <div class="forum-question">
            <div class="forum-question-title">${q.title}</div>
            <div class="forum-question-meta">
                <span>${q.category}</span>
                <span>${q.answers} answers</span>
                <span>${q.views} views</span>
                <span>${q.time}</span>
            </div>
        </div>
    `).join('');
}

// ========================================
// EVENT HANDLERS
// ========================================

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navMobile.classList.toggle('active');
    
    const isOpen = navMobile.classList.contains('active');
    mobileMenuBtn.innerHTML = isOpen ? 
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>` :
        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>`;
});

// Mobile Submenu Toggle
const mobileMenuItems = document.querySelectorAll('.nav-mobile-item.has-submenu');
mobileMenuItems.forEach(item => {
    const link = item.querySelector('.nav-link-mobile');
    link.addEventListener('click', (e) => {
        e.preventDefault();
        mobileMenuItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        item.classList.toggle('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header') && navMobile.classList.contains('active')) {
        navMobile.classList.remove('active');
        mobileMenuBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>`;
    }
    
    // Close dropdowns when clicking outside
    if (!e.target.closest('.filter-dropdown-container')) {
        closeAllDropdowns();
    }
});

// Chat Widget Toggle
chatBtn.addEventListener('click', () => {
    chatPopup.classList.toggle('active');
});

chatClose.addEventListener('click', () => {
    chatPopup.classList.remove('active');
});

// Filter Pills
filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
        const filter = pill.dataset.filter;
        
        if (activeFilters.pills.has(filter)) {
            activeFilters.pills.delete(filter);
            pill.classList.remove('active');
        } else {
            activeFilters.pills.add(filter);
            pill.classList.add('active');
        }
        
        renderActiveFilters();
        renderDoctors(true);
    });
});

// Clear Filters
clearFiltersBtn.addEventListener('click', () => {
    activeFilters.pills.clear();
    activeFilters.timeslots = [];
    activeFilters.feeRange = null;
    
    filterPills.forEach(pill => pill.classList.remove('active'));
    document.querySelectorAll('input[name="timeslot"]').forEach(cb => cb.checked = false);
    document.querySelectorAll('input[name="feeRange"]').forEach(r => r.checked = false);
    
    renderActiveFilters();
    renderDoctors(true);
    showToast('All filters cleared');
});

// Timeslot Dropdown
const timeslotBtn = document.getElementById('timeslotBtn');
const timeslotDropdown = document.getElementById('timeslotDropdown');

timeslotBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = timeslotDropdown.classList.contains('active');
    closeAllDropdowns();
    if (!isActive) {
        timeslotDropdown.classList.add('active');
    }
});

document.getElementById('clearTimeslot').addEventListener('click', () => {
    document.querySelectorAll('input[name="timeslot"]').forEach(cb => cb.checked = false);
});

document.getElementById('applyTimeslot').addEventListener('click', () => {
    activeFilters.timeslots = Array.from(document.querySelectorAll('input[name="timeslot"]:checked')).map(cb => cb.value);
    closeAllDropdowns();
    renderActiveFilters();
    renderDoctors(true);
});

// Fee Range Dropdown
const feeRangeBtn = document.getElementById('feeRangeBtn');
const feeRangeDropdown = document.getElementById('feeRangeDropdown');

feeRangeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isActive = feeRangeDropdown.classList.contains('active');
    closeAllDropdowns();
    if (!isActive) {
        feeRangeDropdown.classList.add('active');
    }
});

document.getElementById('clearFeeRange').addEventListener('click', () => {
    document.querySelectorAll('input[name="feeRange"]').forEach(r => r.checked = false);
});

document.getElementById('applyFeeRange').addEventListener('click', () => {
    const selected = document.querySelector('input[name="feeRange"]:checked');
    activeFilters.feeRange = selected ? selected.value : null;
    closeAllDropdowns();
    renderActiveFilters();
    renderDoctors(true);
});

// Location Card Selection
document.addEventListener('click', (e) => {
    const locationCard = e.target.closest('.location-card');
    if (locationCard) {
        const parent = locationCard.closest('.location-cards');
        parent.querySelectorAll('.location-card').forEach(card => {
            card.classList.remove('active');
        });
        locationCard.classList.add('active');
    }
});

// Search functionality
const searchBtn = document.querySelector('.search-btn');
const searchDoctorInput = document.querySelector('.search-doctor input');

// Real-time search as user types
let searchTimeout;
searchDoctorInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        searchQuery = e.target.value;
        renderDoctors(true);
    }, 300);
});

searchBtn.addEventListener('click', () => {
    const city = document.querySelector('.search-city input').value;
    searchQuery = searchDoctorInput.value;
    renderDoctors(true);
    showToast(`Searching for "${searchQuery || 'all doctors'}" in "${city}"`);
});

// Load More button
loadMoreBtn.addEventListener('click', () => {
    const btn = loadMoreBtn;
    const textSpan = btn.querySelector('.load-more-text');
    const spinnerSpan = btn.querySelector('.load-more-spinner');
    
    btn.disabled = true;
    textSpan.style.display = 'none';
    spinnerSpan.style.display = 'inline-flex';
    
    // Simulate loading delay
    setTimeout(() => {
        renderDoctors(false);
        btn.disabled = false;
        textSpan.style.display = 'inline';
        spinnerSpan.style.display = 'none';
    }, 800);
});

// ========================================
// MODAL HANDLERS
// ========================================

// Forum Modal
document.getElementById('forumLinkDesktop').addEventListener('click', (e) => {
    e.preventDefault();
    forumModal.classList.add('active');
    renderForumQuestions();
});

document.getElementById('forumLinkMobile').addEventListener('click', (e) => {
    e.preventDefault();
    navMobile.classList.remove('active');
    forumModal.classList.add('active');
    renderForumQuestions();
});

document.getElementById('forumModalClose').addEventListener('click', () => {
    forumModal.classList.remove('active');
});

// Forum Categories
document.querySelectorAll('.forum-category').forEach(cat => {
    cat.addEventListener('click', () => {
        document.querySelectorAll('.forum-category').forEach(c => c.classList.remove('active'));
        cat.classList.add('active');
    });
});

// Ask Question Modal
document.getElementById('askQuestionBtn').addEventListener('click', () => {
    forumModal.classList.remove('active');
    askQuestionModal.classList.add('active');
});

document.getElementById('askQuestionModalClose').addEventListener('click', () => {
    askQuestionModal.classList.remove('active');
});

document.getElementById('cancelQuestion').addEventListener('click', () => {
    askQuestionModal.classList.remove('active');
    forumModal.classList.add('active');
});

document.getElementById('askQuestionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    askQuestionModal.classList.remove('active');
    showToast('Your question has been submitted successfully!');
    e.target.reset();
});

// Join as Doctor Modal
document.getElementById('joinDoctorLinkDesktop').addEventListener('click', (e) => {
    e.preventDefault();
    joinDoctorModal.classList.add('active');
});

document.getElementById('joinDoctorLinkMobile').addEventListener('click', (e) => {
    e.preventDefault();
    navMobile.classList.remove('active');
    joinDoctorModal.classList.add('active');
});

document.getElementById('joinDoctorModalClose').addEventListener('click', () => {
    joinDoctorModal.classList.remove('active');
});

document.getElementById('joinDoctorForm').addEventListener('submit', (e) => {
    e.preventDefault();
    joinDoctorModal.classList.remove('active');
    showToast('Registration submitted! We will contact you shortly.');
    e.target.reset();
});

// Login Modal
document.getElementById('loginBtn').addEventListener('click', () => {
    loginModal.classList.add('active');
});

document.querySelector('.btn-login-mobile').addEventListener('click', () => {
    navMobile.classList.remove('active');
    loginModal.classList.add('active');
});

document.getElementById('loginModalClose').addEventListener('click', () => {
    loginModal.classList.remove('active');
});

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    showToast('OTP sent to your phone number!');
    e.target.reset();
});

// Doctor Profile Modal
document.getElementById('doctorProfileModalClose').addEventListener('click', () => {
    doctorProfileModal.classList.remove('active');
});

// Specialty links in dropdown (Desktop)
document.querySelectorAll('.dropdown-section .dropdown-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const text = link.textContent.trim();
        const specialties = ['Dermatologist', 'Gynecologist', 'Psychiatrist', 'Cardiologist', 'Orthopedic Surgeon', 'Neurologist'];
        
        if (specialties.includes(text)) {
            e.preventDefault();
            filterBySpecialty(text);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// Specialty links in mobile submenu
document.querySelectorAll('.submenu .submenu-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const text = link.textContent.trim();
        const specialties = ['Dermatologist', 'Gynecologist', 'Psychiatrist', 'Cardiologist', 'Orthopedic Surgeon', 'Neurologist'];
        
        if (specialties.includes(text)) {
            e.preventDefault();
            navMobile.classList.remove('active');
            filterBySpecialty(text);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// View Profile button click handler (event delegation)
doctorsList.addEventListener('click', (e) => {
    const viewProfileBtn = e.target.closest('.btn-view-profile');
    if (viewProfileBtn) {
        const card = viewProfileBtn.closest('.doctor-card');
        const doctorName = card.querySelector('.doctor-name').textContent;
        const doctor = allDoctors.find(d => d.name === doctorName);
        if (doctor) {
            showDoctorProfile(doctor);
        }
    }
    
    const videoCallBtn = e.target.closest('.btn-video-call');
    if (videoCallBtn) {
        const card = videoCallBtn.closest('.doctor-card');
        const doctorName = card.querySelector('.doctor-name').textContent;
        showToast(`Starting video call with ${doctorName}...`);
    }
});

// Close modals on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            modal.classList.remove('active');
        });
        closeAllDropdowns();
    }
});

// ========================================
// INFINITE SCROLL (Enabled)
// ========================================

let isLoading = false;

function handleScroll() {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const filtered = getFilteredDoctors();
    
    if (scrollTop + clientHeight >= scrollHeight - 300 && !isLoading && displayedDoctors.length < filtered.length) {
        isLoading = true;
        
        const btn = loadMoreBtn;
        const textSpan = btn.querySelector('.load-more-text');
        const spinnerSpan = btn.querySelector('.load-more-spinner');
        
        btn.disabled = true;
        textSpan.style.display = 'none';
        spinnerSpan.style.display = 'inline-flex';
        
        setTimeout(() => {
            renderDoctors(false);
            isLoading = false;
            btn.disabled = false;
            textSpan.style.display = 'inline';
            spinnerSpan.style.display = 'none';
        }, 800);
    }
}

// Infinite scroll enabled
window.addEventListener('scroll', handleScroll);

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    renderDoctors(true);
});