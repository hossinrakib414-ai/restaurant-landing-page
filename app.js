document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Dynamic Menu Filter Functionality ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and add to clicked one
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            menuItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    // Show item
                    item.style.display = 'flex';
                    // Optional subtle fade-in effect
                    item.style.opacity = '0';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    // Hide item
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- 2. Reservation Form Submission Handler ---
    const reservationForm = document.getElementById('reservation-form');

    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page from reloading

        // Capture values
        const name = document.getElementById('name').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;

        // Simple alert confirmation mock-up
        alert(`Thank you, ${name}! Your table reservation for ${guests} person(s) on ${date} at ${time} has been successfully requested.`);
        
        // Reset the form
        reservationForm.reset();
    });
});