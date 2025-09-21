// Data for the website
        const slogans = [
            "Nourish your body, calm your mind.",
            "Wellness is a journey, not a destination.",
            "Eat well, feel good, live better.",
            "Your body is a temple. Take care of it."
        ];

        const dailyTips = [
            "Start your day with a glass of water to hydrate and kickstart your metabolism.",
            "Take a 10-minute walk after each meal to aid digestion.",
            "Practice mindful eating by focusing on the taste and texture of your food.",
            "Aim for at least 7-8 hours of quality sleep each night for optimal recovery.",
            "Incorporate a variety of colorful fruits and vegetables into your diet.",
            "Try a 5-minute meditation session to reduce stress and improve focus."
        ];

        const recipes = [
            {
                id: 1,
                name: "Protein Pancakes",
                category: "breakfast",
                description: "Fluffy, high-protein pancakes that make a healthy and filling start to your day.",
                image: "images/Protein Pancake- Recipe.jpg",
                ingredients: ["1/2 cup rolled oats","1/2 cup cottage cheese (or Greek yogurt)","2 eggs","1/2 tsp cinnamon","1 tsp honey (optional)"],
                steps: ["Blend oats, cottage cheese, eggs, and cinnamon until smooth.","Heat a non-stick pan and pour batter into small pancakes.","Cook until golden on both sides.","Drizzle with honey if desired."],
                nutrition: {
                    calories: "320 kcal",
                    protein: "25 g",
                    carbs: "30 g",
                    fat: "10 g"
                }
            },
             {
                id: 2,
                name: "Veggie Omelette",
                category: "breakfast",
                description: "A low-carb, protein-rich breakfast packed with vegetables and flavor.",
                image: "images/Veggie Omelet- Recipe.jpg",
                ingredients: ["3 eggs (or 2 whole eggs + 2 egg whites)","1/4 cup diced bell peppers","1/4 cup spinach","1/4 cup diced onions","1 tsp olive oil","Salt & pepper to taste"],
                steps: ["Heat olive oil in a pan.","Add vegetables and sauté until soft.","Whisk eggs and pour over vegetables.","Cook until firm, fold, and serve warm."],
                nutrition: {
                    calories: "280 kcal",
                    protein: "22 g",
                    carbs: "6 g",
                    fat: "18 g"
                }
            },
             {
                id: 3,
                name: "Greek Yogurt Parfait",
                category: "breakfast",
                description: "A quick, refreshing, and nutrient-dense breakfast with protein and probiotics.",
                image: "images/Greek Yogurt Parfait- Recipe.jpg",
                ingredients: ["1 cup Greek yogurt","1/4 cup granola","1/2 cup mixed berries","1 tsp honey"],
                steps: ["In a glass, layer yogurt, granola, and berries.","Repeat layers and drizzle with honey.","Serve chilled."],
                nutrition: {
                    calories: "300 kcal",
                    protein: "15 g",
                    carbs: "45 g",
                    fat: "7 g"
                }
            },
            {
                id: 4,
                name: "Turkey & Avocado Wrap",
                category: "lunch",
                description: "A lean and protein-packed wrap, perfect for a quick and satisfying lunch.",
                image: "images/Turkey & Avacado Wrap- Recipe.jpg",
                ingredients: ["1 whole wheat tortilla","100 g sliced turkey breast","1/4 avocado, mashed","1/2 cup spinach leaves","1 tbsp hummus"],
                steps: ["Spread hummus on tortilla.","Layer turkey, avocado, and spinach.","Roll tightly and slice in half."],
                nutrition: {
                    calories: "380 kcal",
                    protein: "28 g",
                    carbs: "35 g",
                    fat: "12 g"
                }
            },
            {
                id: 5,
                name: "Tuna Brown Rice Bowl",
                category: "lunch",
                description: "A high-protein, omega-3-packed meal that’s both filling and nutritious.",
                image: "images/Tuna Rice Bowl.jpg",
                ingredients: ["1 can tuna in water (drained)","1/2 cup cooked brown rice","1/2 cup steamed broccoli","1 tbsp olive oil","1 tbsp soy sauce"],
                steps: ["In a bowl, add brown rice as the base.","Top with tuna and broccoli.","Drizzle with olive oil and soy sauce."],
                nutrition: {
                    calories: "420 kcal",
                    protein: "35 g",
                    carbs: "40 g",
                    fat: "14 g"
                }
            },
            {
                id: 6,
                name: "Lentil & Veggie Soup",
                category: "lunch",
                description: "A hearty, fiber-rich plant-based lunch that keeps you full and energized.",
                image: "images/Lentil & Veggie Soup.jpg",
                ingredients: ["1/2 cup dry lentils","1 cup diced mixed vegetables (carrots, celery, spinach)","3 cups vegetable broth","1 tsp olive oil","1/2 tsp cumin","Salt & pepper to taste"],
                steps: ["Heat olive oil in a pot and sauté vegetables.","Add lentils, broth, and seasoning.","Simmer for 25–30 minutes until lentils are soft.","Serve warm."],
                nutrition: {
                    calories: "350 kcal",
                    protein: "20 g",
                    carbs: "55 g",
                    fat: "6 g"
                }
            },
            {
                id: 7,
                name: "Grilled Shrimp with Quinoa & Veggies",
                category: "dinner",
                description: "A light, protein-packed seafood dinner perfect for muscle recovery.",
                image: "images/Grilled Shrimp.jpg",
                ingredients: ["150 g shrimp, peeled and deveined","1/2 cup cooked quinoa","1/2 cup zucchini slices","1/2 cup bell peppers","1 tsp olive oil","1/2 tsp garlic powder"],
                steps: ["Season shrimp with olive oil, garlic powder, salt, and pepper.","Grill shrimp until pink.","Serve with quinoa and sautéed zucchini & bell peppers."],
                nutrition: {
                    calories: "430 kcal",
                    protein: "35 g",
                    carbs: "38 g",
                    fat: "12 g"
                }
            },
            {
                id: 8,
                name: "Lean Beef Stir-Fry",
                category: "dinner",
                description: "A flavorful, high-protein dinner with lean beef and crisp vegetables.",
                image: "images/Beef Stir Fry.jpg",
                ingredients: ["150 g lean beef strips","1 cup broccoli florets","1/2 cup bell peppers","1/2 cup carrots","1 tbsp soy sauce","1 tsp sesame oil"],
                steps: ["Heat sesame oil in a wok.","Stir-fry beef until browned.","Add vegetables and soy sauce.","Cook until vegetables are tender-crisp."],
                nutrition: {
                    calories: "480 kcal",
                    protein: "40 g",
                    carbs: "30 g",
                    fat: "18 g"
                }
            },
            {
                id: 9,
                name: "Chickpea & Spinach Curry",
                category: "dinner",
                description: "A plant-based, protein-rich curry with warming spices and creamy flavor.",
                image: "images/Chickpea & Spinach Curry.jpg",
                ingredients: ["1 can chickpeas, drained","1 cup spinach","1/2 cup diced tomatoes","1/2 onion, chopped","1 tsp curry powder","1 tsp olive oil"],
                steps: ["Heat olive oil in a pan, sauté onions until soft.","Add tomatoes, chickpeas, and curry powder.","Simmer for 10 minutes, then stir in spinach.","Serve with a small portion of brown rice."],
                nutrition: {
                    calories: "400 kcal",
                    protein: "18 g",
                    carbs: "55 g",
                    fat: "9 g"
                }
            }
        ];
        
        const workouts = {
            'all': {
                'none': ['Push-ups', 'Squats', 'Plank', 'Lunges'],
                'dumbbells': ['Dumbbell Squats', 'Dumbbell Rows', 'Overhead Press', 'Dumbbell Bench Press'],
                'barbell': ['Barbell Squats', 'Front Press', 'Barbell Rows', ]
            },
            'arms': {
                'none': ['Diamond Push-ups', 'Tricep Dips' ],
                'dumbbells': ['Dumbbell Bicep Curls', 'Dumbbell Tricep Extensions', 'Hammer Curls', 'Concentration Curls'],
                'barbell': ['Barbell Bicep Curls', 'Skull Crusher']
            },
            'shoulders': {
                'none': ['Pike Push-ups', 'Tricep Dips', 'Plank Jacks'],
                'dumbbells': ['Dumbbell Shoulder Press', 'Lateral Raises', 'Bent Over Flyes'],
                'barbell': ['Front raises', 'Front Press', 'Upright Rows']
            },
            'chest': {
                'none': ['Push-ups', 'Incline Push-Up', 'Decline Push-Up'],
                'dumbbells': ['Dumbbell Bench Press', 'Dumbbell Flyes', 'Dumbbell Pullover', 'Incline Dumbbell Press'],
                'barbell': ['Barbell Bench Press', 'Barbell Pullover', 'Incline Barbell Press', 'Decline Barbell Press']
            },
            'back': {
                'none': ['Push-ups', 'Pull-ups','Chin-ups'],
                'dumbbells': ['Dumbbell Rows', 'Dumbbell Underhand Rows'],
                'barbell': ['Barbell Rows', 'Barbell Underhand Rows', 'Deadlifts']
            },
            'legs': {
                'none': ['Squats', 'Lunges', 'Calf Raises'],
                'dumbbells': ['Goblet Squats', 'Dumbbell Lunges', 'Romanian Deadlifts'],
                'barbell': ['Barbell Squats', 'Barbell Lunges', 'Romanian Deadlifts']
            },
            'core': {
                'none': ['Plank', 'Crunches', 'Leg Raises', 'V-Ups'],
                'dumbbells': ['Russian Twists', 'Weighted Crunches', 'Weighted V-Ups'],
            }
        };

        // DOM Elements
        const pages = document.querySelectorAll('.page');
        const navLinks = document.querySelector('.nav-links');
        const hamburgerMenu = document.querySelector('.hamburger-menu');
        const recipeContainer = document.getElementById('recipes-container');
        const recipeSearch = document.getElementById('recipe-search');
        const recipeFilter = document.getElementById('recipe-filter');
        const modal = document.getElementById('recipe-modal');
        const closeModalBtn = document.querySelector('.close-btn');
        const modalDetails = document.getElementById('modal-recipe-details');

        // Reusable function to handle page switching
        function showPage(pageId) {
            pages.forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
        }

        // Navigation
        document.querySelectorAll('a[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showPage(e.target.dataset.page);
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
            });
        });
        
        hamburgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Home Page Functionality
        let currentSloganIndex = 0;
        const sloganText = document.getElementById('slogan-text');
        
        function rotateSlogans() {
            sloganText.textContent = slogans[currentSloganIndex];
            currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
        }
        setInterval(rotateSlogans, 5000); // Change slogan every 5 seconds
        rotateSlogans(); // Initial call

        function updateDailyTip() {
            const today = new Date();
            const dayIndex = today.getDate() % dailyTips.length;
            document.getElementById('daily-tip').textContent = dailyTips[dayIndex];
        }
        updateDailyTip();

        // Footer Newsletter
        const newsletterForm = document.getElementById('newsletter-form');
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('newsletter-email').value;
            localStorage.setItem('newsletterEmail', email);
            // Use a custom modal in a real app, but an alert will suffice for now.
            alert('Thank you for subscribing!'); 
            newsletterForm.reset();
        });

        // Recipes Page Functionality
        function renderRecipes(filteredRecipes) {
            recipeContainer.innerHTML = '';
            filteredRecipes.forEach(recipe => {
                const card = document.createElement('div');
                card.className = 'recipe-card card';
                card.innerHTML = `
                    <img src="${recipe.image}" onerror="this.src='https://placehold.co/400x300/a2d2ff/2c3e50?text=Image%20Not%20Found';" alt="${recipe.name}">
                    <div style="padding: 1.5rem;">
                        <h3>${recipe.name}</h3>
                        <p>${recipe.description}</p>
                    </div>
                `;
                card.addEventListener('click', () => showRecipeDetails(recipe));
                recipeContainer.appendChild(card);
            });
        }
        
        function populateFilterOptions() {
            const categories = [...new Set(recipes.map(recipe => recipe.category))];
            categories.forEach(category => {
                const option = document.createElement('option');
                option.value = category;
                option.textContent = category.charAt(0).toUpperCase() + category.slice(1);
                recipeFilter.appendChild(option);
            });
        }

        function filterRecipes() {
            const searchTerm = recipeSearch.value.toLowerCase();
            const filterCategory = recipeFilter.value;

            const filtered = recipes.filter(recipe => {
                const matchesSearch = recipe.name.toLowerCase().includes(searchTerm);
                const matchesFilter = filterCategory === 'all' || recipe.category === filterCategory;
                return matchesSearch && matchesFilter;
            });

            renderRecipes(filtered);
        }

        recipeSearch.addEventListener('input', filterRecipes);
        recipeFilter.addEventListener('change', filterRecipes);
        
        function showRecipeDetails(recipe) {
            modalDetails.innerHTML = `
                <div class="recipe-details">
                    <h3>${recipe.name}</h3>
                    <p><strong>Description:</strong> ${recipe.description}</p>
                    <h4>Ingredients</h4>
                    <ul>
                        ${recipe.ingredients.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                    <h4>Instructions</h4>
                    <ol>
                        ${recipe.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                    <h4>Nutritional Information</h4>
                    <table>
                        <thead>
                            <tr>
                                <th>Calories</th>
                                <th>Protein</th>
                                <th>Carbs</th>
                                <th>Fat</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${recipe.nutrition.calories}</td>
                                <td>${recipe.nutrition.protein}</td>
                                <td>${recipe.nutrition.carbs}</td>
                                <td>${recipe.nutrition.fat}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
            modal.style.display = 'flex';
        }
        
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        // Initialize Recipes Page
        populateFilterOptions();
        renderRecipes(recipes);

        // Calorie Calculator Functionality
        const calculateBtn = document.getElementById('calculate-btn');
        calculateBtn.addEventListener('click', () => {
            const age = document.getElementById('age').value;
            const gender = document.getElementById('gender').value;
            const height = document.getElementById('height').value;
            const weight = document.getElementById('weight').value;
            const activityFactor = parseFloat(document.getElementById('activity-level').value);

            if (!age || !height || !weight) {
                // Use a custom modal in a real app, but an alert will suffice for now.
                alert('Please fill out all fields.');
                return;
            }

            let bmr;
            if (gender === 'male') {
                bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
            } else { // female
                bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
            }
            const tdee = bmr * activityFactor;
            
            const carbsGrams = (tdee * 0.50) / 4;
            const proteinGrams = (tdee * 0.20) / 4;
            const fatGrams = (tdee * 0.30) / 9;

            document.getElementById('bmr-result').textContent = bmr.toFixed(0);
            document.getElementById('tdee-result').textContent = tdee.toFixed(0);
            document.getElementById('carbs-result').textContent = carbsGrams.toFixed(0);
            document.getElementById('protein-result').textContent = proteinGrams.toFixed(0);
            document.getElementById('fat-result').textContent = fatGrams.toFixed(0);
            
            document.getElementById('calculator-results').style.display = 'block';
        });

        // Workout Generator Functionality
        const generateWorkoutBtn = document.getElementById('generate-workout-btn');
        const startWorkoutBtn = document.getElementById('start-workout-btn');
        const workoutList = document.getElementById('workout-list');
        const timerDisplay = document.getElementById('timer-display');
        
        generateWorkoutBtn.addEventListener('click', () => {
            const bodyPart = document.getElementById('body-part').value;
            const equipment = document.getElementById('equipment').value;
            const selectedWorkouts = workouts[bodyPart][equipment];
            
            workoutList.innerHTML = '';
            selectedWorkouts.forEach(exercise => {
                const item = document.createElement('div');
                item.className = 'workout-item';
                item.innerHTML = `<p>${exercise}</p>`;
                workoutList.appendChild(item);
            });
            
            document.getElementById('workout-plan').style.display = 'block';
            startWorkoutBtn.style.display = 'inline-block';
        });
        
        let countdownInterval;
        let exercises = [];
        let currentExerciseIndex = 0;

        startWorkoutBtn.addEventListener('click', () => {
            const bodyPart = document.getElementById('body-part').value;
            const equipment = document.getElementById('equipment').value;
            exercises = workouts[bodyPart][equipment];
            currentExerciseIndex = 0;
            startCountdown(60); // 60-second timer for each exercise
        });

        function startCountdown(duration) {
            let timer = duration;
            startWorkoutBtn.style.display = 'none';
            if (workoutList.children[currentExerciseIndex]) {
                workoutList.children[currentExerciseIndex].classList.add('btn-pulse');
            }

            countdownInterval = setInterval(() => {
                timerDisplay.textContent = timer;
                timer--;
                
                if (timer < 0) {
                    clearInterval(countdownInterval);
                    if (workoutList.children[currentExerciseIndex]) {
                        workoutList.children[currentExerciseIndex].classList.remove('btn-pulse');
                    }
                    currentExerciseIndex++;
                    if (currentExerciseIndex < exercises.length) {
                        startCountdown(duration);
                    } else {
                        timerDisplay.textContent = 'Workout Complete!';
                        startWorkoutBtn.style.display = 'inline-block';
                        startWorkoutBtn.textContent = 'Restart Workout';
                    }
                }
            }, 1000);
        }

        // Mindfulness Page Functionality
        const breathingCircle = document.getElementById('breathing-circle');
        const mindfulTimerDisplay = document.getElementById('mindful-timer-display');
        const timerButtons = document.querySelectorAll('.timer-buttons .btn');
        const startBreathingBtn = document.getElementById('start-breathing-btn');
        const stopBreathingBtn = document.getElementById('stop-breathing-btn');
        const toggleSoundBtn = document.getElementById('toggle-sound-btn');
        const ambientSound = document.getElementById('ambient-sound');
        const sessionCountEl = document.getElementById('session-count');

        let mindfulnessInterval;
        let remainingTime;
        let sessionCount = parseInt(localStorage.getItem('mindfulSessions')) || 0;
        sessionCountEl.textContent = sessionCount;

        // Function to reset the timer and UI
        function resetTimer() {
            clearInterval(mindfulnessInterval);
            breathingCircle.classList.remove('breathe-in');
            breathingCircle.classList.remove('breathe-out');
        }

        // Function to start the breathing timer
        function startBreathingTimer() {
            if (mindfulnessInterval) clearInterval(mindfulnessInterval);
            breathingCircle.classList.add('breathe-in');
            startBreathingBtn.style.display = 'none';
            stopBreathingBtn.style.display = 'inline-block';

            mindfulnessInterval = setInterval(() => {
                remainingTime--;
                const minutes = Math.floor(remainingTime / 60);
                const seconds = remainingTime % 60;
                mindfulTimerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

                if (remainingTime <= 0) {
                    clearInterval(mindfulnessInterval);
                    breathingCircle.classList.remove('breathe-in');
                    breathingCircle.classList.remove('breathe-out');
                    mindfulTimerDisplay.textContent = "Session Complete!";
                    stopBreathingBtn.style.display = 'none';
                    sessionCount++;
                    localStorage.setItem('mindfulSessions', sessionCount);
                    sessionCountEl.textContent = sessionCount;
                    // Reset the start button to appear again
                    startBreathingBtn.style.display = 'inline-block';
                    // Stop sound if it's playing
                    if (!ambientSound.paused) {
                        ambientSound.pause();
                        toggleSoundBtn.textContent = 'Toggle Sound';
                    }
                }
            }, 1000);
        }

        // Handle clicks on the time duration buttons
        timerButtons.forEach(button => {
            button.addEventListener('click', () => {
                const duration = parseInt(button.dataset.time, 10);
                remainingTime = duration;
                const minutes = Math.floor(remainingTime / 60);
                const seconds = remainingTime % 60;
                mindfulTimerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                // Show the start button
                startBreathingBtn.style.display = 'inline-block';
                // Stop any running timer
                resetTimer();
            });
        });

        // Handle Start and Stop buttons
        startBreathingBtn.addEventListener('click', startBreathingTimer);
        
        stopBreathingBtn.addEventListener('click', () => {
            resetTimer();
            // Reset timer display to a default value, or the last selected time
            mindfulTimerDisplay.textContent = "00:00"; 
            startBreathingBtn.style.display = 'inline-block';
        });

        toggleSoundBtn.addEventListener('click', () => {
            if (ambientSound.paused) {
                ambientSound.play();
                toggleSoundBtn.textContent = 'Stop Sound';
            } else {
                ambientSound.pause();
                toggleSoundBtn.textContent = 'Toggle Sound';
            }
        });

        // Contact Page Functionality
        const contactForm = document.getElementById('contact-form');
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const formMessage = document.getElementById('form-message');
        
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            // Basic Form Validation
            if (nameInput.value.trim() === '') {
                isValid = false;
                document.getElementById('name-error').textContent = 'Name is required.';
            } else {
                document.getElementById('name-error').textContent = '';
            }

            if (!emailInput.value.includes('@') || emailInput.value.trim() === '') {
                isValid = false;
                document.getElementById('email-error').textContent = 'Please enter a valid email address.';
            } else {
                document.getElementById('email-error').textContent = '';
            }

            if (messageInput.value.trim() === '') {
                isValid = false;
                document.getElementById('message-error').textContent = 'Message cannot be empty.';
            } else {
                document.getElementById('message-error').textContent = '';
            }

            if (isValid) {
                const feedback = {
                    name: nameInput.value,
                    email: emailInput.value,
                    message: messageInput.value,
                    timestamp: new Date().toISOString()
                };
                
                let feedbackArray = JSON.parse(localStorage.getItem('feedback')) || [];
                feedbackArray.push(feedback);
                localStorage.setItem('feedback', JSON.stringify(feedbackArray));
                
                formMessage.textContent = 'Thank you for your feedback! It has been submitted.';
                contactForm.reset();
            } else {
                formMessage.textContent = 'Please fix the errors above.';
            }
        });

        // FAQ Accordion
        const accordionItems = document.querySelectorAll('.accordion-item');
        accordionItems.forEach(item => {
            item.querySelector('.accordion-header').addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                accordionItems.forEach(i => i.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });