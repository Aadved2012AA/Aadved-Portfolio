let a = ["A Web Developer.", "A Coder.", "An Innovator.", "A Learner.", "A Creator.", "An Ambitious Soul."];
let ref = document.getElementById("text");
let ind = 0, cInd = 0;
let remove = false;

function typing() {
    if (ind < a.length) {
        let currentText = a[ind];
        if (!remove && cInd < currentText.length) {
            ref.textContent += currentText.charAt(cInd);
            cInd++;
            setTimeout(typing, 100);
        } else if (remove && cInd >= 0) {
            ref.textContent = currentText.substring(0, cInd);
            cInd--;
            setTimeout(typing, 100);
        } else {
            remove = !remove;
            if (!remove) {
                ind = (ind + 1) % a.length;
            }
            setTimeout(typing, 500);
        }
    }
}

typing();



document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});



const scrollButton = document.createElement('button');
scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollButton.setAttribute('id', 'scroll-to-top');
scrollButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #0077be, #00a8e8);
    color: white;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    display: none;
    align-items: center;
    justify-content: center;
    box-shadow: 0 5px 15px rgba(0, 119, 190, 0.3);
    transition: all 0.3s ease;
    z-index: 999;
`;
document.body.appendChild(scrollButton);


// const projectCards = document.querySelectorAll('.project-card');
// const projectObserver = new IntersectionObserver((entries) => {
//     entries.forEach((entry, index) => {
//         if (entry.isIntersecting) {
//             setTimeout(() => {
//                 entry.target.style.opacity = '1';
//                 entry.target.style.transform = 'translateY(0)';
//             }, index * 100);
//         }
//     });
// }, { threshold: 0.1 });

// projectCards.forEach(card => {
//     card.style.opacity = '0';
//     card.style.transform = 'translateY(30px)';
//     card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
//     projectObserver.observe(card);
// });




const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Trigger skill bar animations
            if (entry.target.classList.contains('skills')) {
                animateSkillBars();
            }
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    observer.observe(section);
});

// Add fade-in animation CSS dynamically
const style = document.createElement('style');
style.textContent = `
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    section.fade-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .hero {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);


let skillsAnimated = false;

function animateSkillBars() {
    if (skillsAnimated) return;
    
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');
        setTimeout(() => {
            bar.style.width = progress + '%';
        }, 200);
    });
    
    skillsAnimated = true;
}

animateSkillBars();


