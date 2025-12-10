
        // Sample restaurant data for search results
        const restaurants = [
            { name: "Pizza Palace", cuisine: "Italian", rating: 4.5, deliveryTime: "25-30 min" },
            { name: "Burger King", cuisine: "American", rating: 4.2, deliveryTime: "20-25 min" },
            { name: "Sushi Zen", cuisine: "Japanese", rating: 4.7, deliveryTime: "30-35 min" },
            { name: "Taco Fiesta", cuisine: "Mexican", rating: 4.3, deliveryTime: "15-20 min" },
            { name: "Curry House", cuisine: "Indian", rating: 4.6, deliveryTime: "30-35 min" },
            { name: "Noodle Bar", cuisine: "Chinese", rating: 4.4, deliveryTime: "25-30 min" }
        ];

        // DOM Elements
        const searchBtn = document.getElementById('searchButton');
        const locationInput = document.getElementById('locationInput');
        const searchInput = document.getElementById('searchInput');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const searchResults = document.getElementById('searchResults');
        const resultsList = document.getElementById('resultsList');

        // Initialize inputs with focus
        window.addEventListener('load', () => {
            // Make inputs clickable on mobile
            locationInput.addEventListener('touchstart', function(e) {
                e.stopPropagation();
            }, { passive: true });
            
            searchInput.addEventListener('touchstart', function(e) {
                e.stopPropagation();
            }, { passive: true });
            
            // Auto-focus on location input on desktop
            if (window.innerWidth > 768) {
                locationInput.focus();
            }
        });

        // Search functionality
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            performSearch();
        });

        // Enter key support for search
        locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchInput.focus();
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                performSearch();
            }
        });

        // Function to perform search
        function performSearch() {
            const location = locationInput.value.trim();
            const searchTerm = searchInput.value.trim();
            
            if (!location) {
                showToast('Please enter a delivery location', 'warning');
                locationInput.focus();
                return;
            }
            
            if (!searchTerm) {
                showToast('Please enter what you want to search for', 'warning');
                searchInput.focus();
                return;
            }
            
            // Show loading spinner
            loadingSpinner.style.display = 'block';
            searchResults.style.display = 'none';
            
            // Simulate API call delay
            setTimeout(() => {
                // Hide loading spinner
                loadingSpinner.style.display = 'none';
                
                // Show search results
                displaySearchResults(location, searchTerm);
                searchResults.style.display = 'block';
                
                // Scroll to results
                searchResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Show success message
                showToast(`Found restaurants in ${location} for "${searchTerm}"`, 'success');
            }, 1000);
        }

        // Function to display search results
        function displaySearchResults(location, searchTerm) {
            resultsList.innerHTML = '';
            
            // Filter restaurants based on search term
            const filteredRestaurants = restaurants.filter(restaurant => 
                restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
            );
            
            if (filteredRestaurants.length === 0) {
                resultsList.innerHTML = `
                    <div class="alert alert-info">
                        <i class="fas fa-info-circle me-2"></i>
                        No restaurants found for "${searchTerm}" in ${location}. Try a different search term.
                    </div>
                `;
                return;
            }
            
            filteredRestaurants.forEach(restaurant => {
                const starRating = '★'.repeat(Math.floor(restaurant.rating)) + '☆'.repeat(5 - Math.floor(restaurant.rating));
                
                const resultItem = document.createElement('a');
                resultItem.href = '#';
                resultItem.className = 'list-group-item list-group-item-action';
                resultItem.innerHTML = `
                    <div class="d-flex w-100 justify-content-between align-items-center">
                        <div>
                            <h5 class="mb-1">${restaurant.name}</h5>
                            <p class="mb-1 text-muted">${restaurant.cuisine} • ${starRating} (${restaurant.rating})</p>
                            <small class="text-muted"><i class="fas fa-clock me-1"></i>${restaurant.deliveryTime}</small>
                        </div>
                        <button class="btn btn-sm btn-primary">
                            <i class="fas fa-shopping-cart me-1"></i> Order
                        </button>
                    </div>
                `;
                
                resultItem.addEventListener('click', (e) => {
                    e.preventDefault();
                    showToast(`Opening ${restaurant.name} menu...`, 'info');
                });
                
                resultsList.appendChild(resultItem);
            });
        }

        // Toast notification function
        function showToast(message, type) {
            // Remove existing toasts
            const existingToasts = document.querySelectorAll('.custom-toast');
            existingToasts.forEach(toast => toast.remove());
            
            const toast = document.createElement('div');
            toast.className = 'custom-toast';
            toast.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#00B894' : type === 'warning' ? '#FF6B35' : '#3498db'};
                color: white;
                padding: 15px 25px;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                z-index: 10000;
                transform: translateX(150%);
                transition: transform 0.3s ease;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 10px;
                max-width: 90%;
                word-break: break-word;
            `;
            
            const icon = type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle';
            toast.innerHTML = `
                <i class="fas fa-${icon}"></i>
                <span>${message}</span>
            `;
            
            document.body.appendChild(toast);
            
            // Animate in
            setTimeout(() => {
                toast.style.transform = 'translateX(0)';
            }, 10);
            
            // Animate out after 3 seconds
            setTimeout(() => {
                toast.style.transform = 'translateX(150%)';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        // Scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);
        
        // Observe all elements with fade-in-up class
        document.querySelectorAll('.fade-in-up').forEach(el => {
            observer.observe(el);
        });

        // Add hover effect to service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.zIndex = '10';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.zIndex = '1';
            });
        });

        // Set current year in footer
        document.getElementById('currentYear').textContent = new Date().getFullYear();
        
        // Add animation to service icons
        const serviceIcons = document.querySelectorAll('.service-icon-container i');
        serviceIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'rotate(360deg) scale(1.2)';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'rotate(0) scale(1)';
            });
        });

        // Mobile menu enhancement
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            });
        });

        // Add sample restaurants to location input on click
        locationInput.addEventListener('click', function() {
            if (!this.value || this.value === "New York, NY") {
                const cities = ["New York, NY", "Los Angeles, CA", "Chicago, IL", "Miami, FL", "Houston, TX"];
                const datalist = document.createElement('datalist');
                datalist.id = 'citySuggestions';
                cities.forEach(city => {
                    const option = document.createElement('option');
                    option.value = city;
                    datalist.appendChild(option);
                });
                
                if (!document.getElementById('citySuggestions')) {
                    document.body.appendChild(datalist);
                    this.setAttribute('list', 'citySuggestions');
                }
            }
        });

        // Auto-complete for search input
        searchInput.addEventListener('input', function() {
            const suggestions = ["Pizza", "Burger", "Sushi", "Chinese", "Indian", "Mexican", "Italian", "Thai"];
            const value = this.value.toLowerCase();
            
            if (value.length > 1) {
                const filtered = suggestions.filter(item => 
                    item.toLowerCase().includes(value)
                );
                
                // Show suggestions (simplified version)
                if (filtered.length > 0) {
                    // In a real app, you would show a dropdown here
                }
            }
        });
