// Contact form validation and real-time feedback
document.addEventListener('DOMContentLoaded', function () {
	const form = document.querySelector('#contact form');
	if (!form) return;
	const nameInput = form.querySelector('#name');
	const emailInput = form.querySelector('#email');
	const messageInput = form.querySelector('#message');

	// Helper to show error
	function showError(input, message) {
		let error = input.parentElement.querySelector('.form-error');
		if (!error) {
			error = document.createElement('span');
			error.className = 'form-error';
			input.parentElement.appendChild(error);
		}
		error.textContent = message;
		input.setAttribute('aria-invalid', 'true');
	}

	// Helper to clear error
	function clearError(input) {
		let error = input.parentElement.querySelector('.form-error');
		if (error) error.textContent = '';
		input.removeAttribute('aria-invalid');
	}

	// Email validation regex
	function isValidEmail(email) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	// Real-time validation
	nameInput.addEventListener('input', function() {
		if (nameInput.value.trim() === '') {
			showError(nameInput, 'Name is required.');
		} else {
			clearError(nameInput);
		}
	});
	emailInput.addEventListener('input', function() {
		if (emailInput.value.trim() === '') {
			showError(emailInput, 'Email is required.');
		} else if (!isValidEmail(emailInput.value.trim())) {
			showError(emailInput, 'Please enter a valid email address.');
		} else {
			clearError(emailInput);
		}
	});
	messageInput.addEventListener('input', function() {
		if (messageInput.value.trim() === '') {
			showError(messageInput, 'Message is required.');
		} else {
			clearError(messageInput);
		}
	});

	// On submit validation
	form.addEventListener('submit', function(e) {
		let valid = true;
		if (nameInput.value.trim() === '') {
			showError(nameInput, 'Name is required.');
			valid = false;
		}
		if (emailInput.value.trim() === '') {
			showError(emailInput, 'Email is required.');
			valid = false;
		} else if (!isValidEmail(emailInput.value.trim())) {
			showError(emailInput, 'Please enter a valid email address.');
			valid = false;
		}
		if (messageInput.value.trim() === '') {
			showError(messageInput, 'Message is required.');
			valid = false;
		}
		if (!valid) {
			e.preventDefault();
		}
	});
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function () {
	document.querySelectorAll('nav[role="navigation"] a[href^="#"]').forEach(link => {
		link.addEventListener('click', function (e) {
			const targetId = this.getAttribute('href').slice(1);
			const target = document.getElementById(targetId);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({ behavior: 'smooth' });
				// Optionally close menu on mobile after click
				const nav = document.querySelector('nav[role="navigation"] ul');
				nav.classList.remove('nav-visible');
			}
		});
	});
});
