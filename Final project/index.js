     // DOM Elements
        const addContactBtn = document.getElementById('addContactBtn');
        const contactForm = document.getElementById('contactForm');
        const contactFormElement = document.getElementById('contactFormElement');
        const cancelBtn = document.getElementById('cancelBtn');
        const contactList = document.getElementById('contactList');
        const formTitle = document.getElementById('formTitle');
        const notificationArea = document.getElementById('notificationArea');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');

        // Contact data (would normally come from backend)
        let contacts = [
            { id: 1, name: "John Doe", email: "john@example.com", phone: "555-1234" },
            { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "555-5678" }
        ];

        // Current editing state
        let editingContactId = null;

        // Initialize the app
        function init() {
            renderContactList();
            setupEventListeners();
        }

        // Set up event listeners
        function setupEventListeners() {
            addContactBtn.addEventListener('click', showAddForm);
            cancelBtn.addEventListener('click', hideForm);
            contactFormElement.addEventListener('submit', handleFormSubmit);
            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keyup', handleSearch);
        }

        // Show add contact form
        function showAddForm() {
            editingContactId = null;
            formTitle.textContent = "Add New Contact";
            document.getElementById('contactId').value = "";
            document.getElementById('name').value = "";
            document.getElementById('email').value = "";
            document.getElementById('phone').value = "";
            contactForm.style.display = "block";
        }

        // Show edit contact form
        function showEditForm(contactId) {
            const contact = contacts.find(c => c.id == contactId);
            if (!contact) return;
            
            editingContactId = contactId;
            formTitle.textContent = "Edit Contact";
            document.getElementById('contactId').value = contact.id;
            document.getElementById('name').value = contact.name;
            document.getElementById('email').value = contact.email;
            document.getElementById('phone').value = contact.phone;
            contactForm.style.display = "block";
        }

        // Hide contact form
        function hideForm() {
            contactForm.style.display = "none";
        }

        // Handle form submission
        function handleFormSubmit(e) {
            e.preventDefault();
            
            // Form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            
            if (!name || !email || !phone) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }
            
            if (!validateEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Create or update contact
            if (editingContactId) {
                // Update existing contact
                const index = contacts.findIndex(c => c.id == editingContactId);
                if (index !== -1) {
                    contacts[index] = { 
                        ...contacts[index], 
                        name, 
                        email, 
                        phone 
                    };
                    showNotification('Contact updated successfully!');
                }
            } else {
                // Add new contact
                const newId = contacts.length > 0 
                    ? Math.max(...contacts.map(c => c.id)) + 1 
                    : 1;
                
                contacts.push({
                    id: newId,
                    name,
                    email,
                    phone
                });
                
                showNotification('Contact added successfully!');
            }
            
            // Update UI
            renderContactList();
            hideForm();
        }

        // Delete a contact with confirmation
        function deleteContact(contactId) {
            if (!confirm('Are you sure you want to delete this contact?')) {
                return;
            }
            
            contacts = contacts.filter(c => c.id != contactId);
            showNotification('Contact deleted successfully!');
            renderContactList();
        }

        // Render contact list
        function renderContactList(filteredContacts = null) {
            const data = filteredContacts || contacts;
            
            if (data.length === 0) {
                contactList.innerHTML = `
                    <div class="empty-state">
                        <h3>No contacts found</h3>
                        <p>Try changing your search or add a new contact</p>
                    </div>
                `;
                return;
            }
            
            contactList.innerHTML = data.map(contact => `
                <div class="contact-card" data-id="${contact.id}">
                    <h3 class="contact-name">${contact.name}</h3>
                    <p class="contact-email">✉️ ${contact.email}</p>
                    <p class="contact-phone">📞 ${contact.phone}</p>
                    <div class="contact-actions">
                        <button class="btn btn-edit" onclick="showEditForm(${contact.id})">Edit</button>
                        <button class="btn btn-danger" onclick="deleteContact(${contact.id})">Delete</button>
                    </div>
                </div>
            `).join('');
        }

        // Handle search
        function handleSearch() {
            const searchTerm = searchInput.value.toLowerCase().trim();
            
            if (!searchTerm) {
                renderContactList();
                return;
            }
            
            const filtered = contacts.filter(contact => 
                contact.name.toLowerCase().includes(searchTerm) ||
                contact.email.toLowerCase().includes(searchTerm) ||
                contact.phone.toLowerCase().includes(searchTerm)
            );
            
            renderContactList(filtered);
        }

        // Show notification
        function showNotification(message, type = 'success') {
            notificationArea.innerHTML = `
                <div class="alert alert-${type}">
                    ${message}
                </div>
            `;
            
            // Auto hide after 3 seconds
            setTimeout(() => {
                notificationArea.innerHTML = '';
            }, 3000);
        }

        // Email validation helper
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        // Initialize the application
        init();