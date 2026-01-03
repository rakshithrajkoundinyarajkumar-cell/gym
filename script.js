document.addEventListener('DOMContentLoaded', () => {

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Header Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.backgroundColor = 'rgba(15, 17, 21, 1)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.backgroundColor = 'rgba(15, 17, 21, 0.95)';
        }
    });

    // BMI Calculator
    const bmiForm = document.getElementById('bmi-form');
    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const feet = parseFloat(document.getElementById('feet').value);
            const inches = parseFloat(document.getElementById('inches').value);
            const weight = parseFloat(document.getElementById('weight').value);

            if (feet && inches >= 0 && weight) {
                // Convert height to meters
                const heightInMeters = ((feet * 12) + inches) * 0.0254;
                const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

                const resultBox = document.getElementById('bmi-result');
                const bmiValue = resultBox.querySelector('.bmi-value');
                const bmiStatus = resultBox.querySelector('.bmi-status');

                bmiValue.textContent = bmi;

                let status = '';
                if (bmi < 18.5) status = 'Underweight';
                else if (bmi >= 18.5 && bmi < 25) status = 'Healthy Weight';
                else if (bmi >= 25 && bmi < 30) status = 'Overweight';
                else status = 'Obese';

                bmiStatus.textContent = status;
            }
        });
    }

    // Schedule Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const scheduleDays = document.querySelectorAll('.schedule-day');

    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons and days
                tabBtns.forEach(b => b.classList.remove('active'));
                scheduleDays.forEach(day => day.classList.remove('active'));

                // Add active class to clicked button
                btn.classList.add('active');

                // Show corresponding day
                const target = btn.getAttribute('data-target');
                if (target) {
                    const targetEl = document.getElementById(target);
                    if (targetEl) targetEl.classList.add('active');
                }
            });
        });
    }

    // Join Form Submission
    const joinForm = document.getElementById('join-form');
    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const plan = document.getElementById('plan').value;

            alert(`Thank you ${name}! Your request for the ${plan} has been submitted. We will contact you shortly.`);
            joinForm.reset();
        });
    }

    // Auto-select plan from pricing cards
    const selectPlanBtns = document.querySelectorAll('.select-plan');
    if (selectPlanBtns) {
        selectPlanBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const planType = btn.getAttribute('data-plan');
                const planSelect = document.getElementById('plan');
                if (planSelect) {
                    planSelect.value = planType;
                }
            });
        });
    }

});
