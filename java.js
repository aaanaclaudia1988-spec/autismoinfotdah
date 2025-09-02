/**
 * FAQ Section - Interactive Functionality
 * Handles the show/hide functionality for FAQ items
 */
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Set initial ARIA attributes for accessibility
        question.setAttribute('aria-expanded', 'false');
        question.setAttribute('role', 'button');
        question.setAttribute('tabindex', '0');
        
        // Handle click events
        question.addEventListener('click', toggleFaq);
        
        // Add keyboard support
        question.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFaq(e);
            }
        });
        
        // Handle FAQ item toggle
        function toggleFaq(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
                }
            });
            
            // Toggle current item
            const isExpanded = item.classList.toggle('active');
            question.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
            
            // Smooth scroll to the question when opening
            if (isExpanded) {
                setTimeout(() => {
                    question.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 150);
            }
        }
    });
    
    // Add animation end listener for smoother transitions
    document.querySelectorAll('.faq-answer').forEach(answer => {
        answer.addEventListener('transitionend', function() {
            if (this.style.maxHeight && this.style.maxHeight !== '0px') {
                this.style.overflow = 'visible';
            } else {
                this.style.overflow = 'hidden';
            }
        });
    });
});
