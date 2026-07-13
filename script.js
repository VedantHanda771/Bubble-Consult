document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // DYNAMIC CODE SELECTOR COMPONENT (NEW)
    // ==========================================
    const dropdownBtn = document.getElementById('countryDropdownBtn');
    const dropdownList = document.getElementById('countryList');
    const currentFlag = document.getElementById('currentFlag');
    const currentCode = document.getElementById('currentCode');

    if (dropdownBtn && dropdownList) {
        // Toggle view logic
        dropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownBtn.classList.toggle('active');
        });

        // Item click parsing logic (supports image flags via data-flag-img)
        dropdownList.querySelectorAll('li').forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const selectedImg = item.getAttribute('data-flag-img');
                const selectedCode = item.getAttribute('data-code');

                if (selectedImg && currentFlag.tagName === 'IMG') {
                    currentFlag.src = selectedImg;
                    currentFlag.alt = item.textContent.trim();
                    currentFlag.style.display = 'inline-block';
                } else if (currentFlag.tagName === 'IMG') {
                    currentFlag.removeAttribute('src');
                    currentFlag.style.display = 'none';
                }

                currentCode.textContent = selectedCode;
                dropdownBtn.classList.remove('active');
            });
        });

        // Close dropdown when clicking anywhere else outside the widget
        document.addEventListener('click', () => {
            dropdownBtn.classList.remove('active');
        });
    }

    // ==========================================
    // USER STORY #3: ROTATING CAROUSEL
    // ==========================================
    const dataset = [
        {
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed.",
            author: "-Mr. John Geller"
        },
        {
            text: "Excellent operational frameworks and strategic advisory tracking models. Our implementation infrastructure across front-facing channels accelerated scaling metrics by substantial margins inside single fiscal execution loops.",
            author: "-Corporate Operations Director"
        },
        {
            text: "Bubble Consult engineered a pristine dashboard framework that aligned perfectly across our distributed legacy platforms. User conversion loops metrics optimized immediately.",
            author: "-Sarah Jenkins, Tech Lead"
        }
    ];

    let cursor = 0;
    let rotationTimer = null;
    
    const txtNode = document.getElementById('testimonialText');
    const authNode = document.getElementById('testimonialAuthor');
    const backBtn = document.getElementById('prevBtn');
    const fwdBtn = document.getElementById('nextBtn');

    function renderSlide() {
        if (!txtNode || !authNode || !dataset.length) return;
        const slide = dataset[cursor];
        if (!slide) return;
        txtNode.textContent = slide.text;
        authNode.textContent = slide.author;
    }

    function changeSlide(direction = 1) {
        if (!dataset.length) return;
        cursor = (cursor + direction + dataset.length) % dataset.length;
        renderSlide();
    }

    function startAutoRotation() {
        stopAutoRotation();
        rotationTimer = window.setTimeout(() => {
            changeSlide(1);
            startAutoRotation();
        }, 5000);
    }

    function stopAutoRotation() {
        if (rotationTimer) {
            window.clearTimeout(rotationTimer);
            rotationTimer = null;
        }
    }

    if (backBtn && fwdBtn) {
        backBtn.addEventListener('click', () => {
            changeSlide(-1);
            startAutoRotation();
        });

        fwdBtn.addEventListener('click', () => {
            changeSlide(1);
            startAutoRotation();
        });
    }

    renderSlide();
    startAutoRotation();

    // Pause rotation while hovering over testimonial box and resume afterwards
    const testimonialBoxEl = document.querySelector('.testimonial-box');
    if (testimonialBoxEl) {
        testimonialBoxEl.addEventListener('mouseenter', stopAutoRotation);
        testimonialBoxEl.addEventListener('focusin', stopAutoRotation);
        testimonialBoxEl.addEventListener('mouseleave', startAutoRotation);
        testimonialBoxEl.addEventListener('focusout', startAutoRotation);
    }

    // Add keyboard navigation: left/right arrows for carousel
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            cursor = (cursor === 0) ? dataset.length - 1 : cursor - 1;
            renderSlide();
            startAutoRotation();
        } else if (e.key === 'ArrowRight') {
            cursor = (cursor === dataset.length - 1) ? 0 : cursor + 1;
            renderSlide();
            startAutoRotation();
        }
    });


    // ==========================================
    // USER STORY #4: INPUT SUBMISSION LOGIC
    // ==========================================
    const getQuoteBtn = document.getElementById('getQuoteBtn');
    const contactForm = document.getElementById('contactForm');
    const phoneInput = document.getElementById('phoneInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const errorBox = document.getElementById('errorBox');
    const successContainer = document.getElementById('formSuccess');

    if (getQuoteBtn) {
        getQuoteBtn.addEventListener('click', (event) => {
            event.preventDefault();
            const contactSection = document.getElementById('contact-section');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
            window.setTimeout(() => {
                const firstField = phoneInput || emailInput || messageInput;
                if (firstField) {
                    firstField.focus();
                }
            }, 400);
        });
    }

    // Contact form: disable submit until inputs are valid
    const submitBtn = document.getElementById('contactSubmit');

    function isContactFormValid() {
        if (!phoneInput || !emailInput || !messageInput) return false;
        const phoneVal = phoneInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();
        if (!phoneVal || !emailVal || !messageVal) return false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) return false;
        const phoneRegex = /^\d{7,15}$/;
        if (!phoneRegex.test(phoneVal.replace(/[-+() ]/g, ''))) return false;
        return true;
    }

    function updateSubmitState() {
        if (!submitBtn) return;
        submitBtn.disabled = !isContactFormValid();
    }

    // Attach input listeners to validate live
    [phoneInput, emailInput, messageInput].forEach(el => {
        if (el) el.addEventListener('input', updateSubmitState);
    });

    // Ensure initial disabled state
    updateSubmitState();

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            errorBox.style.display = 'none';
            errorBox.textContent = '';

            const phoneVal = phoneInput.value.trim();
            const emailVal = emailInput.value.trim();
            const messageVal = messageInput.value.trim();

            if (!phoneVal || !emailVal || !messageVal) {
                showError('All required input parameters must be completely populated.');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                showError('Invalid email configuration. Please use a clean standard format (e.g., mail@domain.com).');
                return;
            }

            const phoneRegex = /^\d{7,15}$/;
            if (!phoneRegex.test(phoneVal.replace(/[-+() ]/g, ''))) {
                showError('Invalid numeric phone input details detected.');
                return;
            }

            contactForm.style.display = 'none';
            successContainer.style.display = 'block';
            // Move focus to success message for screen readers
            try { successContainer.focus(); } catch (e) { /* ignore */ }
            // Show a clear browser alert confirming successful submission
            try {
                const codeText = (typeof currentCode !== 'undefined') ? currentCode.textContent : '';
                alert(`Submitted successfully! We'll contact you at ${codeText} ${phoneVal} or ${emailVal}.`);
            } catch (err) {
                // fallback alert
                alert('Submitted successfully! Thank you — we will contact you shortly.');
            }
            successContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }

    function showError(errorMessage) {
        if (!errorBox) return;
        errorBox.textContent = errorMessage;
        errorBox.style.display = 'block';
    }

    // Newsletter form handling
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterMsg = document.getElementById('newsletterMsg');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            newsletterMsg.textContent = '';
            const emailVal = newsletterEmail.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                newsletterMsg.textContent = 'Please enter a valid email address.';
                newsletterMsg.style.color = '#ffe6e6';
                return;
            }

            // Simulate subscription success (replace with real API call)
            newsletterMsg.textContent = 'Thanks — subscription confirmed!';
            newsletterMsg.style.color = '#e6fffa';
            newsletterEmail.value = '';
        });
    }

    // Image viewer: open image-viewer.html with image src and name when images are clicked
    function attachImageViewer(selector) {
        document.querySelectorAll(selector).forEach(img => {
            img.style.cursor = 'pointer';
            img.addEventListener('click', (e) => {
                const src = img.getAttribute('src');
                const name = (img.getAttribute('alt') || src.split('/').pop()).replace(/ /g, '%20');
                // Open in new tab using query param
                const url = `image-viewer.html?src=${encodeURIComponent(src)}&name=${encodeURIComponent(name)}`;
                window.open(url, '_blank');
            });
        });
    }

    // Attach to all images in the page body except decorative icons (small widths)
    attachImageViewer('body img');
});