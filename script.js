// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggle = question.querySelector('.toggle');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').style.display = 'none';
                    otherItem.querySelector('.toggle').textContent = '+';
                }
            });
            
            // Toggle current item
            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                toggle.textContent = '+';
            } else {
                answer.style.display = 'block';
                toggle.textContent = '−';
            }
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Play button animation
    const playButtons = document.querySelectorAll('.play-button');
    playButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translate(-50%, -50%) scale(1.1)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
    
    // Resource card hover effect enhancement
    const resourceCards = document.querySelectorAll('.resource-card');
    resourceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
            card.style.borderBottom = '3px solid #4285f4';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
            card.style.borderBottom = '3px solid #eee';
        });
    });
    
    // Security card hover effect enhancement
    const securityCards = document.querySelectorAll('.security-card');
    securityCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            card.style.borderBottom = '3px solid #4285f4';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
            card.style.borderBottom = '3px solid #eee';
        });
    });
    
    // Product card hover effect enhancement
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.1)';
            card.style.borderBottom = '3px solid #4285f4';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
            card.style.borderBottom = '3px solid #eee';
        });
    });
    
    // FAQ item hover effect enhancement
    faqItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.borderBottom = '3px solid #4285f4';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.borderBottom = '3px solid #eee';
        });
    });
    
    // Video thumbnail hover effect
    const videoThumbnails = document.querySelectorAll('.video-thumbnail');
    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('mouseenter', () => {
            thumbnail.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.15)';
        });
        
        thumbnail.addEventListener('mouseleave', () => {
            thumbnail.style.boxShadow = '0 15px 50px rgba(0, 0, 0, 0.1)';
        });
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    
    if (hamburger && nav) {
        hamburger.addEventListener('click', () => {
            nav.classList.toggle('active');
            
            // Animate hamburger to X when menu is open
            hamburger.classList.toggle('active');
        });
    }
});