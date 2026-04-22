
        // Mission Data with 6 missions
        const missions = {
            volcano: {
                missionImage: "pics/mission volcano research.webp",
                name: "Volcanic Research",
                icon: "bi-lightning-charge-fill",
                video: "https://cdn.pixabay.com/video/2020/08/30/48596-454825141_large.mp4",
                robotIcon: "bi-fire",
                difficulty: "hard",
                correct: { sensors: ["thermal", "lidar"], locomotion: "tracks", power: "rtg", armor: "titanium" }
            },
            space: {
                missionImage: "pics/mission deep space.jpg",
                name: "Deep Space Station",
                icon: "bi-stars",
                video: "https://cdn.pixabay.com/video/2023/04/25/160402-821086414_large.mp4",
                robotIcon: "bi-sun",
                difficulty: "hard",
                correct: { sensors: ["lidar", "imu"], locomotion: "thrusters", power: "solar", armor: "carbon" }
            },
            ocean: {
                missionImage: "pics/mission ocean abyss.jfif",
                name: "Ocean Abyss",
                icon: "bi-water",
                video: "https://cdn.pixabay.com/video/2020/04/30/37712-414754673_large.mp4",
                robotIcon: "bi-droplet-fill",
                difficulty: "hard",
                correct: { sensors: ["sonar", "thermal"], locomotion: "thrusters", power: "rtg", armor: "rcc" }
            },
            arctic: {
                missionImage:"pics/mission arctic resarch.jfif",
                name: "Arctic Research",
                icon: "bi-snow",
                video: "https://cdn.pixabay.com/video/2020/03/03/33193-396036986_large.mp4",
                robotIcon: "bi-snow2",
                difficulty: "medium",
                correct: { sensors: ["thermal", "lidar"], locomotion: "tracks", power: "battery", armor: "titanium" }
            },
            desert: {
                missionImage:"pics/mission desert expedition.webp",
                name: "Desert Expedition",
                icon: "bi-sun-fill",
                video: "https://cdn.pixabay.com/video/2021/10/22/92837-638016606_large.mp4",
                robotIcon: "bi-circle-half",
                difficulty: "medium",
                correct: { sensors: ["lidar", "thermal"], locomotion: "wheels", power: "solar", armor: "carbon" }
            },
            jungle: {
                missionImage:"pics/mission amazon rainforest.jpg",
                name: "Amazon Rainforest",
                icon: "bi-tree-fill",
                video: "https://cdn.pixabay.com/video/2023/01/26/148042-793525159_large.mp4",
                robotIcon: "bi-flower1",
                difficulty: "medium",
                correct: { sensors: ["thermal", "lidar"], locomotion: "legs", power: "battery", armor: "carbon" }
            }
        };

        // Mission descriptions
        const missionDescriptions = {
            volcano: "Explore active volcanic regions to study magma formations and predict eruptions.",
            space: "Maintain and repair orbital stations in zero-gravity microgravity operations.",
            ocean: "Explore the deepest parts of the ocean where sunlight never reaches.",
            arctic: "Research polar ice sheets and study climate change in extreme cold.",
            desert: "Map unexplored desert territories and study extreme heat adaptation.",
            jungle: "Map unexplored jungle territories and study biodiversity in dense forests."
        };

        // Mission Hints - Detailed guidance for each mission
        const missionHints = {
            volcano: {
                location: "Active volcanic regions and geological hot spots",
                conditions: "Extreme heat exceeding 800°C, toxic volcanic gases, unstable terrain with lava flows, abrasive ash particles, and potential sudden eruptions",
                requirements: "Thermal imaging for detecting heat sources, rugged tracks for uneven volcanic terrain, nuclear RTG power for remote operations, titanium armor for heat and impact resistance",
                formGuidance: "Thermal cameras detect lava tubes and magma chambers. Tracks provide stability on ash and rocky surfaces. Nuclear power works where solar is blocked by smoke. Titanium withstands extreme heat and flying debris."
            },
            space: {
                location: "Orbital stations and deep space environments",
                conditions: "Zero gravity with microgravity fluctuations, intense cosmic radiation, extreme temperature variations from -150°C to +120°C, vacuum environment, and debris hazards",
                requirements: "LiDAR for precise 3D mapping in zero-G, IMU for orientation and attitude control, thrusters for microgravity propulsion, solar panels for sustained energy, carbon fiber for radiation shielding and lightweight protection",
                formGuidance: "IMU sensors are essential for maintaining orientation without gravity. Thrusters replace wheels or tracks in zero-G. Solar panels provide unlimited power in space. Carbon fiber protects from radiation while minimizing weight."
            },
            ocean: {
                location: "Deep ocean trenches and underwater cave systems",
                conditions: "Crushing pressure exceeding 1,100 bar at depth, complete darkness, strong ocean currents, corrosive saltwater, and limited communication range",
                requirements: "Sonar for underwater navigation and mapping, thrusters for precise underwater movement, nuclear RTG for extended deep missions, RCC composite armor for pressure resistance",
                formGuidance: "Sonar works where light cannot penetrate. Thrusters provide maneuverability in currents. Nuclear power is essential where solar cannot reach. RCC composite withstands the crushing pressure of the deep ocean."
            },
            arctic: {
                location: "Polar ice sheets and arctic research stations",
                conditions: "Temperatures reaching -60°C, blizzard conditions with whiteout visibility, ice crevasses and uneven snow terrain, limited daylight during winter months",
                requirements: "Thermal imaging for detecting heat signatures through snow, rugged tracks for ice and snow traversal, battery power for cold environments, titanium armor for extreme cold and impact resistance",
                formGuidance: "Thermal cameras detect wildlife and geological features under snow. Tracks provide traction on ice. Batteries work well in cold climates. Titanium remains durable at extreme cold temperatures."
            },
            desert: {
                location: "Arid desert regions and sand dune environments",
                conditions: "Extreme heat up to 50°C, sandstorms with abrasive particles, shifting sand dunes, limited water resources, and intense solar radiation",
                requirements: "LiDAR for terrain mapping through sand, wheels for efficient movement on flat sand, solar panels for abundant desert energy, carbon fiber for lightweight heat reflection",
                formGuidance: "LiDAR penetrates sandstorms for navigation. Wheels are most energy-efficient on flat desert terrain. Solar panels thrive with abundant desert sunlight. Carbon fiber reflects heat and keeps the robot cool."
            },
            jungle: {
                location: "Dense tropical rainforest and overgrown terrain",
                conditions: "Dense vegetation blocking paths, high humidity causing corrosion, uneven terrain with roots and mud, abundant wildlife, and limited visibility",
                requirements: "Thermal cameras for detecting animals and finding paths, multi-legged systems for navigating obstacles, battery power for quiet operation, carbon fiber for flexible protection against vegetation",
                formGuidance: "Thermal imaging spots animals and human-made structures through dense foliage. Legs adapt to uneven terrain with roots and rocks. Batteries provide quiet operation that won't disturb wildlife. Carbon fiber flexes without breaking."
            }
        };

        // Components Data with tooltips
        const components = {
            sensors: [
                { id: "sonar", name: "Sonar", desc: "Sound navigation for underwater detection", icon: "bi-broadcast", tooltip: "Perfect for underwater mapping" },
                { id: "lidar", name: "LiDAR", desc: "Laser 3D terrain mapping and obstacle detection", icon: "bi-radar", tooltip: "Maps terrain in any conditions" },
                { id: "thermal", name: "Thermal Camera", desc: "Infrared imaging for heat signatures", icon: "bi-thermometer-half", tooltip: "Detects heat sources and wildlife" },
                { id: "imu", name: "IMU", desc: "Inertial measurement for orientation control", icon: "bi-compass", tooltip: "Essential for zero-G navigation" },
                { id: "ultrasonic", name: "Ultrasonic", desc: "Proximity sensors for collision avoidance", icon: "bi-soundwave", tooltip: "Short-range obstacle detection" }
            ],
            locomotion: [
                { id: "wheels", name: "Wheel System", desc: "Efficient for flat, rocky terrain", icon: "bi-circle", tooltip: "Best for smooth desert terrain" },
                { id: "tracks", name: "Track System", desc: "Maximum traction on rough surfaces", icon: "bi-distribute-vertical", tooltip: "Handles volcanic ash and snow" },
                { id: "thrusters", name: "Thruster Array", desc: "Precision propulsion for underwater or zero-G", icon: "bi-rocket-takeoff", tooltip: "Zero-G and underwater movement" },
                { id: "legs", name: "Leg Mechanism", desc: "Adaptive locomotion for jungle terrain", icon: "bi-wifi", tooltip: "Navigates uneven terrain" }
            ],
            power: [
                { id: "battery", name: "Li-ion Battery", desc: "High-capacity energy storage", icon: "bi-battery-full", tooltip: "Lightweight for jungle/arctic" },
                { id: "rtg", name: "Nuclear RTG", desc: "Radioisotope generator for remote power", icon: "bi-exclamation-triangle-fill", tooltip: "Works where sun cannot reach" },
                { id: "solar", name: "Solar Panels", desc: "Photovoltaic arrays for sustained power", icon: "bi-brightness-high-fill", tooltip: "Unlimited power in space/desert" },
                { id: "tethered", name: "Tethered Cable", desc: "Direct power from surface station", icon: "bi-plug", tooltip: "Limited but unlimited power" }
            ],
            armor: [
                { id: "titanium", name: "Titanium Alloy", desc: "Extreme heat and impact resistant", icon: "bi-shield-fill", tooltip: "Withstands extreme conditions" },
                { id: "carbon", name: "Carbon Fiber", desc: "Lightweight flexible protection", icon: "bi-hexagon", tooltip: "Adapts to varied environments" },
                { id: "rcc", name: "RCC Composite", desc: "Reinforced carbon-carbon for pressure", icon: "bi-circle-fill", tooltip: "Handles crushing pressure" }
            ]
        };

        // Ideal Robot Reference Data
        const idealRobots = {
            volcano: {
                name: "Volcanic Explorer Platform",
                image: "pics/Volcanic Research.jpg",
                description: "This thermal-resistant tracked vehicle features titanium armor plating, dual thermal and LiDAR sensors for navigating dangerous terrain, powered by a compact nuclear RTG system designed for continuous operation in extreme heat environments."
            },
            space: {
                name: "Orbital Maintenance Unit",
                image: "pics/deep space station.jpg",
                description: "A thruster-propelled robot with IMU and LiDAR for precise zero-G maneuvering. Carbon fiber construction provides radiation shielding while keeping mass minimal. Solar arrays ensure continuous power generation in orbit."
            },
            ocean: {
                name: "Deep Submergence Vehicle",
                image: "pics/ocean abyss.jfif",
                description: "Built to withstand crushing ocean pressures with RCC composite hull. Sonar and thermal sensors enable navigation in complete darkness. Thrusters provide precise control in strong currents, powered by nuclear RTG for unlimited depth."
            },
            arctic: {
                name: "Polar Research Rover",
                image: "pics/arctic research.jfif",
                description: "A rugged tracked vehicle with titanium armor rated for extreme cold. Thermal and LiDAR sensors map ice formations and detect wildlife. High-capacity batteries perform reliably in sub-zero temperatures."
            },
            desert: {
                name: "Desert Traversal System",
                image: "pics/desert expidition.jpg",
                description: "An energy-efficient wheeled platform with large solar arrays for desert power generation. LiDAR and thermal cameras navigate sandstorms and map terrain. Carbon fiber body reflects heat and reduces cooling needs."
            },
            jungle: {
                name: "Rainforest Survey Bot",
                image: "pics/amazon rainforest.jpeg",
                description: "A multi-legged adaptive robot with carbon fiber frame that navigates dense vegetation. Thermal cameras detect wildlife through foliage. Battery power provides quiet operation for undisturbed wildlife observation."
            }
        };

        // Weight distribution
        const weights = { sensor1: 20, sensor2: 15, locomotion: 25, power: 25, armor: 15 };

        // State
        let currentMission = null;
        let selectedComponents = { sensors: [], locomotion: null, power: null, armor: null };
        let currentCategory = 'sensors';
        let tutorialStep = 0;
        let isDarkTheme = true;
        let isMuted = false;
        let audioFiles = {};
        let masterVolume = 0.8;
        let currentAmbient = null;

        // Audio file paths
        const audioPaths = {
            click: 'click.mp3',
            select: 'select.mp3',
            cheer: 'cheer.mp3',
            woaah: 'woaah.mp3',
            space: 'space_ambient.mp3',
            volcano: 'volcano_ambient.mp3',
            ocean: 'ocean_ambient.mp3',
            arctic: 'arctic_ambient.mp3',
            desert: 'desert_ambient.mp3',
            jungle: 'jungle_ambient.mp3'
        };

        // Initialize all audio files
        function initAudio() {
            Object.keys(audioPaths).forEach(key => {
                audioFiles[key] = new Audio(audioPaths[key]);
                audioFiles[key].volume = masterVolume;
            });
        }

        // Set volume function
        function setVolume(value) {
            masterVolume = value / 100;
            Object.values(audioFiles).forEach(audio => {
                audio.volume = masterVolume;
            });
        }

        // Play click sound
        function playClickSound() {
            if (isMuted || !audioFiles.click) return;
            audioFiles.click.currentTime = 0;
            audioFiles.click.play().catch(() => {});
        }

        // Play select sound
        function playSelectSound() {
            if (isMuted || !audioFiles.select) return;
            audioFiles.select.currentTime = 0;
            audioFiles.select.play().catch(() => {});
        }

        // Play success cheer
        function playSuccessSound() {
            if (isMuted || !audioFiles.cheer) return;
            audioFiles.cheer.currentTime = 0;
            audioFiles.cheer.play().catch(() => {});
        }

        // Play fail woaah
        function playFailSound() {
            if (isMuted || !audioFiles.woaah) return;
            audioFiles.woaah.currentTime = 0;
            audioFiles.woaah.play().catch(() => {});
        }

        // Play score reveal sound
        function playScoreSound(score) {
            if (isMuted) return;
            if (score >= 80) {
                playSuccessSound();
            } else {
                playFailSound();
            }
        }

        // Play ambient music for mission
        function playAmbientSound(missionId) {
            if (isMuted) return;

            // Stop current ambient
            stopAmbient();

            const missionAmbient = {
                volcano: 'volcano',
                space: 'space',
                ocean: 'ocean',
                arctic: 'arctic',
                desert: 'desert',
                jungle: 'jungle'
            };

            const ambientKey = missionAmbient[missionId] || 'space';
            const ambientAudio = audioFiles[ambientKey];

            if (ambientAudio) {
                ambientAudio.loop = true;
                ambientAudio.currentTime = 0;
                ambientAudio.play().catch(() => {});
                currentAmbient = ambientKey;
            }
        }

        // Stop ambient music
        function stopAmbient() {
            Object.keys(audioPaths).forEach(key => {
                if (audioFiles[key] && audioFiles[key] !== audioFiles.click && audioFiles[key] !== audioFiles.select && audioFiles[key] !== audioFiles.cheer && audioFiles[key] !== audioFiles.woaah) {
                    audioFiles[key].pause();
                    audioFiles[key].currentTime = 0;
                }
            });
            currentAmbient = null;
        }

        // Toggle sound
        function toggleSound() {
            isMuted = !isMuted;
            const soundToggle = document.getElementById('sound-toggle');

            if (isMuted) {
                soundToggle.innerHTML = '<span class="icon"><i class="bi bi-volume-mute-fill"></i></span>';
                soundToggle.classList.add('muted');
                stopAmbient();
            } else {
                soundToggle.innerHTML = '<span class="icon"><i class="bi bi-volume-up-fill"></i></span>';
                soundToggle.classList.remove('muted');
                if (currentMission) {
                    playAmbientSound(currentMission);
                }
            }
        }

        // Tutorial steps
        const tutorialSteps = [
            { icon: "bi-crosshair", title: "Choose Your Mission", text: "Select an extreme environment for your robot deployment", steps: ["Pick a mission from the grid", "Each mission has unique challenges", "Review the mission intelligence briefing"] },
            { icon: "bi-tools", title: "Build Your Robot", text: "Configure your robot with 5 components", steps: ["Select 2 sensors (multiple selection)", "Pick 1 locomotion system", "Choose 1 power source", "Select 1 armor type"] },
            { icon: "bi-rocket-takeoff", title: "Deploy & Score", text: "Deploy your robot and see how well it performs", steps: ["Get scored on component accuracy", "Learn why each component works", "Compare with the ideal robot reference"] }
        ];

        // Initialize
        function init() {
            initAudio();
            renderMissions();
            renderComponents();
            checkTutorial();
        }

        // Check if first time user
        function checkTutorial() {
            const hasSeenTutorial = localStorage.getItem('robotTutorialSeen');
            if (!hasSeenTutorial) {
                showTutorial();
            }
        }

        // Show tutorial
        function showTutorial() {
            document.getElementById('tutorial-overlay').classList.add('active');
            updateTutorialContent();
        }

        // Update tutorial content
        function updateTutorialContent() {
            const step = tutorialSteps[tutorialStep];
            document.getElementById('tutorial-icon').innerHTML = `<span class="icon"><i class="${step.icon}"></i></span>`;
            document.getElementById('tutorial-title').textContent = step.title;
            document.getElementById('tutorial-text').textContent = step.text;

            const stepsHtml = step.steps.map((s, i) => `
                <div class="tutorial-step">
                    <div class="tutorial-step-num">${i + 1}</div>
                    <span>${s}</span>
                </div>
            `).join('');
            document.getElementById('tutorial-steps').innerHTML = stepsHtml;

            document.getElementById('tutorial-btn').textContent = tutorialStep === tutorialSteps.length - 1 ? "Start Mission" : "Next";
        }

        // Next tutorial step
        function nextTutorialStep() {
            if (tutorialStep < tutorialSteps.length - 1) {
                tutorialStep++;
                updateTutorialContent();
            } else {
                closeTutorial();
            }
        }

        // Close tutorial
        function closeTutorial() {
            document.getElementById('tutorial-overlay').classList.remove('active');
            localStorage.setItem('robotTutorialSeen', 'true');
        }

        // Render missions
        function renderMissions() {
            const grid = document.getElementById('mission-grid');
            const difficultyLabels = {
                hard: "Expert",
                medium: "Advanced",
                easy: "Beginner"
            };

            grid.innerHTML = Object.entries(missions).map(([id, m]) => `
                <div class="mission-card" data-mission="${id}" onclick="selectMission('${id}')">
<div class="mission-card-image" style="background-image:url('${m.missionImage}');"></div>
                    <div class="mission-difficulty ${m.difficulty}">${difficultyLabels[m.difficulty]}</div>
                    <div class="mission-card-content">
                        <h3>${m.name}</h3>
                        <p>${missionDescriptions[id]}</p>
                        <div class="mission-meta">
                            <span class="mission-tag"><span class="icon"><i class="bi bi-robot"></i></span> Robot</span>
                            <span class="mission-tag"><span class="icon"><i class="bi ${m.icon}"></i></span> ${m.name}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Render components
        function renderComponents() {
            ['sensors', 'locomotion', 'power', 'armor'].forEach(cat => {
                const grid = document.getElementById(`${cat}-grid`);
                grid.innerHTML = components[cat].map(comp => `
                    <div class="component-card tooltip" data-category="${cat}" data-id="${comp.id}" data-tooltip="${comp.tooltip}" onclick="selectComponent('${cat}', '${comp.id}')">
                        <div class="component-icon"><span class="icon"><i class="bi ${comp.icon}"></i></span></div>
                        <div class="component-info">
                            <h4>${comp.name}</h4>
                            <p>${comp.desc}</p>
                        </div>
                        <div class="check-indicator"><span class="icon"><i class="bi bi-check-lg"></i></span></div>
                    </div>
                `).join('');
            });
        }

        // Render mission hint panel
        function renderMissionHint(missionId) {
            const hint = missionHints[missionId];
            const hintContent = document.getElementById('hint-content');

            hintContent.innerHTML = `
                <div class="hint-item">
                    <div class="hint-item-icon"><span class="icon"><i class="bi bi-geo-alt-fill"></i></span></div>
                    <div class="hint-item-content">
                        <h4>Operating Environment</h4>
                        <p>${hint.location}</p>
                    </div>
                </div>
                <div class="hint-item">
                    <div class="hint-item-icon"><span class="icon"><i class="bi bi-exclamation-triangle-fill"></i></span></div>
                    <div class="hint-item-content">
                        <h4>Challenging Conditions</h4>
                        <p>${hint.conditions}</p>
                    </div>
                </div>
                <div class="hint-item">
                    <div class="hint-item-icon"><span class="icon"><i class="bi bi-check-circle-fill"></i></span></div>
                    <div class="hint-item-content">
                        <h4>Key Requirements</h4>
                        <p>${hint.requirements}</p>
                    </div>
                </div>
                <div class="hint-item">
                    <div class="hint-item-icon"><span class="icon"><i class="bi bi-lightbulb-fill"></i></span></div>
                    <div class="hint-item-content">
                        <h4>Design Guidance</h4>
                        <p>${hint.formGuidance}</p>
                    </div>
                </div>
            `;
        }

        // Select mission
        function selectMission(missionId) {
            playClickSound();
            currentMission = missionId;
            const mission = missions[missionId];

            const bgVideo = document.getElementById('bg-video');
            bgVideo.src = mission.video;

            document.getElementById('current-mission-name').textContent = mission.name;
            document.getElementById('mission-icon').innerHTML = `<span class="icon"><i class="bi ${mission.robotIcon}"></i></span>`;
            document.getElementById('robot-preview-visual').innerHTML = `<span class="icon"><i class="bi bi-robot"></i></span>`;

            // Render mission hints
            renderMissionHint(missionId);

            document.getElementById('phase-missions').classList.remove('active');
            document.getElementById('phase-selection').classList.add('active');

            // Play mission-specific ambient sound
            setTimeout(() => playAmbientSound(missionId), 100);

            resetSelections();
        }

        // Reset selections
        function resetSelections() {
            selectedComponents = { sensors: [], locomotion: null, power: null, armor: null };
            document.querySelectorAll('.component-card').forEach(card => {
                card.classList.remove('selected', 'disabled');
                card.querySelector('.check-indicator').style.display = 'none';
            });
            updateUI();
            updateRobotPreview();
        }

        // Show category
        function showCategory(category) {
            currentCategory = category;
            document.querySelectorAll('.category-tab').forEach(tab => tab.classList.remove('active'));
            event.target.closest('.category-tab').classList.add('active');
            document.querySelectorAll('.category-panel').forEach(panel => panel.style.display = 'none');
            document.getElementById(`category-${category}`).style.display = 'block';
        }

        // Select component
        function selectComponent(category, id) {
            const card = document.querySelector(`.component-card[data-category="${category}"][data-id="${id}"]`);
            if (card.classList.contains('disabled')) return;

            if (category === 'sensors') {
                const index = selectedComponents.sensors.indexOf(id);
                if (index > -1) {
                    selectedComponents.sensors.splice(index, 1);
                    card.classList.remove('selected');
                    card.querySelector('.check-indicator').style.display = 'none';
                    playClickSound();
                } else if (selectedComponents.sensors.length < 2) {
                    selectedComponents.sensors.push(id);
                    card.classList.add('selected');
                    card.querySelector('.check-indicator').style.display = 'block';
                    playSelectSound();
                }
            } else {
                if (selectedComponents[category] === id) {
                    selectedComponents[category] = null;
                    card.classList.remove('selected');
                    card.querySelector('.check-indicator').style.display = 'none';
                    playClickSound();
                } else {
                    document.querySelectorAll(`.component-card[data-category="${category}"]`).forEach(c => {
                        c.classList.remove('selected');
                        c.querySelector('.check-indicator').style.display = 'none';
                    });
                    selectedComponents[category] = id;
                    card.classList.add('selected');
                    card.querySelector('.check-indicator').style.display = 'block';
                    playSelectSound();
                }
            }

            updateUI();
            updateRobotPreview();
        }

        // Update UI
        function updateUI() {
            document.getElementById('sensor-counter').textContent = `${selectedComponents.sensors.length}/2`;
            document.getElementById('locomotion-counter').textContent = selectedComponents.locomotion ? '1/1' : '0/1';
            document.getElementById('power-counter').textContent = selectedComponents.power ? '1/1' : '0/1';
            document.getElementById('armor-counter').textContent = selectedComponents.armor ? '1/1' : '0/1';

            document.getElementById('dot-s1').className = 'progress-dot' + (selectedComponents.sensors.length >= 1 ? ' complete' : '');
            document.getElementById('dot-s2').className = 'progress-dot' + (selectedComponents.sensors.length >= 2 ? ' complete' : '');
            document.getElementById('dot-loc').className = 'progress-dot' + (selectedComponents.locomotion ? ' complete' : '');
            document.getElementById('dot-pow').className = 'progress-dot' + (selectedComponents.power ? ' complete' : '');
            document.getElementById('dot-arm').className = 'progress-dot' + (selectedComponents.armor ? ' complete' : '');

            const total = selectedComponents.sensors.length + (selectedComponents.locomotion ? 1 : 0) + (selectedComponents.power ? 1 : 0) + (selectedComponents.armor ? 1 : 0);
            document.getElementById('submit-btn').disabled = total !== 5;

            document.querySelectorAll('.component-card[data-category="sensors"]').forEach(card => {
                if (selectedComponents.sensors.length >= 2 && !card.classList.contains('selected')) {
                    card.classList.add('disabled');
                } else {
                    card.classList.remove('disabled');
                }
            });
        }

        // Update robot preview
        function updateRobotPreview() {
            document.getElementById('robot-preview-visual').innerHTML = `<span class="icon"><i class="bi bi-robot"></i></span>`;

            const getName = (cat, id) => {
                const comp = components[cat]?.find(c => c.id === id);
                return comp ? comp.name : '--';
            };

            const s1 = selectedComponents.sensors[0];
            const s2 = selectedComponents.sensors[1];

            document.getElementById('badge-s1').textContent = `S1: ${s1 ? getName('sensors', s1) : '--'}`;
            document.getElementById('badge-s1').className = 'component-badge' + (s1 ? ' active' : '');

            document.getElementById('badge-s2').textContent = `S2: ${s2 ? getName('sensors', s2) : '--'}`;
            document.getElementById('badge-s2').className = 'component-badge' + (s2 ? ' active' : '');

            document.getElementById('badge-loc').textContent = `Move: ${selectedComponents.locomotion ? getName('locomotion', selectedComponents.locomotion) : '--'}`;
            document.getElementById('badge-loc').className = 'component-badge' + (selectedComponents.locomotion ? ' active' : '');

            document.getElementById('badge-pow').textContent = `Power: ${selectedComponents.power ? getName('power', selectedComponents.power) : '--'}`;
            document.getElementById('badge-pow').className = 'component-badge' + (selectedComponents.power ? ' active' : '');

            document.getElementById('badge-arm').textContent = `Armor: ${selectedComponents.armor ? getName('armor', selectedComponents.armor) : '--'}`;
            document.getElementById('badge-arm').className = 'component-badge' + (selectedComponents.armor ? ' active' : '');
        }

        // Calculate score
        function calculateScore() {
            const mission = missions[currentMission];
            let score = 0;
            const breakdown = [];

            const sensor1Correct = mission.correct.sensors.includes(selectedComponents.sensors[0]);
            breakdown.push({ category: 'Sensor 1', selected: selectedComponents.sensors[0], correct: sensor1Correct, weight: weights.sensor1 });
            if (sensor1Correct) score += weights.sensor1;

            const sensor2Correct = mission.correct.sensors.includes(selectedComponents.sensors[1]);
            breakdown.push({ category: 'Sensor 2', selected: selectedComponents.sensors[1], correct: sensor2Correct, weight: weights.sensor2 });
            if (sensor2Correct) score += weights.sensor2;

            const locCorrect = selectedComponents.locomotion === mission.correct.locomotion;
            breakdown.push({ category: 'Locomotion', selected: selectedComponents.locomotion, correct: locCorrect, weight: weights.locomotion });
            if (locCorrect) score += weights.locomotion;

            const powCorrect = selectedComponents.power === mission.correct.power;
            breakdown.push({ category: 'Power', selected: selectedComponents.power, correct: powCorrect, weight: weights.power });
            if (powCorrect) score += weights.power;

            const armCorrect = selectedComponents.armor === mission.correct.armor;
            breakdown.push({ category: 'Armor', selected: selectedComponents.armor, correct: armCorrect, weight: weights.armor });
            if (armCorrect) score += weights.armor;

            return { score, breakdown };
        }

        // Submit design
        function submitDesign() {
            const { score, breakdown } = calculateScore();

            // Stop ambient sound
            stopAmbient();

            playClickSound();

            document.getElementById('bg-video').src = missions[currentMission].video;
            document.getElementById('phase-selection').classList.remove('active');
            document.getElementById('phase-results').classList.add('active');

            const scoreCircle = document.getElementById('score-circle');
            scoreCircle.className = 'score-circle';
            if (score >= 80) scoreCircle.classList.add('high-score');
            else if (score >= 50) scoreCircle.classList.add('medium-score');
            else scoreCircle.classList.add('low-score');

            // Play score sound after animation
            setTimeout(() => playScoreSound(score), 2000);

            animateScore(score);

            const mission = missions[currentMission];
            document.getElementById('robot-emoji').innerHTML = `<span class="icon"><i class="bi bi-robot"></i></span>`;
            document.getElementById('robot-caption').textContent = `${mission.name} -- Robot Configuration`;
            document.getElementById('robot-badge').textContent = currentMission.toUpperCase() + ' ROBOT';

            // Render ideal robot reference
            const idealRobot = idealRobots[currentMission];
            document.getElementById('ideal-robot-image').innerHTML = `<img src="${idealRobot.image}" alt="${idealRobot.name}" onerror="this.style.display='none'">`;
            document.getElementById('ideal-robot-name').textContent = idealRobot.name;
            document.getElementById('ideal-robot-desc').textContent = idealRobot.description;

            const feedbackCard = document.getElementById('feedback-card');
            feedbackCard.className = 'feedback-card';
            if (score >= 80) {
                feedbackCard.classList.add('high');
                document.getElementById('feedback-title').textContent = 'Mission Success';
                document.getElementById('feedback-text').textContent = 'Your robot design is excellent. This configuration matches real-world engineering solutions for this mission environment.';
            } else if (score >= 50) {
                feedbackCard.classList.add('medium');
                document.getElementById('feedback-title').textContent = 'Partial Success';
                document.getElementById('feedback-text').textContent = 'Your design would function, but some component choices could be optimized for better mission performance.';
            } else {
                feedbackCard.classList.add('low');
                document.getElementById('feedback-title').textContent = 'Design Challenge';
                document.getElementById('feedback-text').textContent = 'Your current configuration needs improvement. Consider the mission intelligence briefing and ideal robot reference for better design choices.';
            }

            const breakdownList = document.getElementById('breakdown-list');
            breakdownList.innerHTML = breakdown.map(item => {
                const compName = getComponentName(item.category.toLowerCase(), item.selected);
                return `
                    <div class="breakdown-item">
                        <div class="breakdown-left">
                            <div class="breakdown-icon ${item.correct ? 'correct' : 'incorrect'}">
                                <span class="icon"><i class="bi ${item.correct ? 'bi-check-lg' : 'bi-x-lg'}"></i></span>
                            </div>
                            <div>
                                <div class="breakdown-category">${item.category}</div>
                                <div class="breakdown-component">${compName}</div>
                            </div>
                        </div>
                        <span class="breakdown-points ${item.correct ? 'correct' : 'incorrect'}">${item.correct ? `+${item.weight}%` : '+0%'}</span>
                    </div>
                `;
            }).join('');

            // Show confetti for high scores
            if (score >= 80) {
                launchConfetti();
            }
        }

        // Get component name
        function getComponentName(category, id) {
            if (category.includes('sensor')) {
                const sensor = components.sensors.find(s => s.id === id);
                return sensor ? `${sensor.name}` : id || 'None';
            }
            const comp = components[category]?.find(c => c.id === id);
            return comp ? `${comp.name}` : id || 'None';
        }

        // Animate score
        function animateScore(targetScore) {
            let currentScore = 0;
            const duration = 2000;
            const startTime = performance.now();

            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easeOut = 1 - Math.pow(1 - progress, 3);
                currentScore = Math.round(easeOut * targetScore);
                document.getElementById('score-value').textContent = `${currentScore}%`;

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
        }

        // Launch confetti
        function launchConfetti() {
            const container = document.getElementById('confetti-container');
            const colors = ['#0ea5e9', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6'];

            for (let i = 0; i < 80; i++) {
                setTimeout(() => {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';
                    confetti.style.left = Math.random() * 100 + 'vw';
                    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                    confetti.style.animationDelay = Math.random() * 0.5 + 's';
                    container.appendChild(confetti);

                    setTimeout(() => confetti.remove(), 4000);
                }, i * 30);
            }
        }

        // Share score
        function shareScore() {
            const { score } = calculateScore();
            const mission = missions[currentMission];
            const text = `Robot Command Center\n${mission.name}\nScore: ${score}%\nCan you beat my score?`;

            if (navigator.share) {
                navigator.share({
                    title: 'Robot Command Center',
                    text: text,
                    url: window.location.href
                });
            } else {
                navigator.clipboard.writeText(text + '\n' + window.location.href);
                alert('Score copied to clipboard');
            }
        }

        // Toggle theme
        function toggleTheme() {
            isDarkTheme = !isDarkTheme;
            document.body.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
            document.querySelector('.theme-toggle').innerHTML = isDarkTheme
                ? '<span class="icon"><i class="bi bi-moon-fill"></i></span>'
                : '<span class="icon"><i class="bi bi-sun-fill"></i></span>';
        }

        // Navigation functions
        function goToMissions() {
            // Stop ambient sound
            stopAmbient();
            playClickSound();

            document.getElementById('phase-results').classList.remove('active');
            document.getElementById('phase-selection').classList.remove('active');
            document.getElementById('phase-missions').classList.add('active');
            currentMission = null;
            resetSelections();
        }

        function goToSelection() {
            playClickSound();
            document.getElementById('phase-results').classList.remove('active');
            document.getElementById('phase-selection').classList.add('active');
            document.getElementById('bg-video').src = missions[currentMission].video;
            setTimeout(() => playAmbientSound(currentMission), 100);
            resetSelections();
        }

        document.addEventListener('DOMContentLoaded', init);





(function () {
  "use strict";

  // 检查是否在 iframe 中
  if (window.self === window.top) {
    return; // 不在 iframe 中，不执行
  }

  // 检查是否已经初始化过
  if (window.__iframeHighlightInitialized) {
    return;
  }
  window.__iframeHighlightInitialized = true;
  console.log("Iframe 高亮脚本已加载");

  // 创建高亮覆盖层
  var overlay = document.createElement("div");
  overlay.id = "iframe-highlight-overlay";
  overlay.style.cssText = "\n    position: fixed;\n    top: 0;\n    left: 0;\n    width: 100vw;\n    height: 100vh;\n    pointer-events: none;\n    z-index: 999999;\n    overflow: hidden;\n  ";

  // 创建悬停高亮框（虚线边框）
  var highlightBox = document.createElement("div");
  highlightBox.id = "iframe-highlight-box";
  highlightBox.style.cssText = "\n    position: absolute;\n    border: 2px dashed #007AFF;\n    background: rgba(0, 122, 255, 0.08);\n    pointer-events: none;\n    display: none;\n    transition: all 0.1s ease;\n    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.8);\n    border-radius: 2px;\n  ";

  // 创建选中节点的常驻高亮框（实线边框）
  var selectedBox = document.createElement("div");
  selectedBox.id = "iframe-selected-box";
  selectedBox.style.cssText = "\n    position: absolute;\n    border: 2px solid #007AFF;\n    pointer-events: none;\n    display: none;\n    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.9), 0 0 8px rgba(255, 107, 53, 0.4);\n    border-radius: 2px;\n    z-index: 1000000;\n  ";

  // 创建悬停标签显示
  var tagLabel = document.createElement("div");
  tagLabel.id = "iframe-tag-label";
  tagLabel.style.cssText = "\n    position: absolute;\n    background: #007AFF;\n    color: white;\n    padding: 2px 6px;\n    font-size: 11px;\n    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;\n    border-radius: 2px;\n    pointer-events: none;\n    display: none;\n    white-space: nowrap;\n    z-index: 1000001;\n    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);\n    font-weight: 500;\n  ";

  // 创建选中节点标签
  var selectedLabel = document.createElement("div");
  selectedLabel.id = "iframe-selected-label";
  selectedLabel.style.cssText = "\n    position: absolute;\n    background: #007AFF;\n    color: white;\n    padding: 3px 8px;\n    font-size: 11px;\n    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;\n    border-radius: 3px;\n    pointer-events: none;\n    display: none;\n    white-space: nowrap;\n    z-index: 1000002;\n    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);\n    font-weight: 600;\n  ";
  overlay.appendChild(highlightBox);
  overlay.appendChild(selectedBox);
  overlay.appendChild(tagLabel);
  overlay.appendChild(selectedLabel);
  document.body.appendChild(overlay);

  // 存储当前选中的元素
  var selectedElement = null;
  var highlightEnabled = false;

  // 更新选中元素的高亮显示
  function updateSelectedHighlight(element) {
    console.log("updateSelectedHighlight called with:", element);
    if (!element) {
      selectedBox.style.display = "none";
      selectedLabel.style.display = "none";
      selectedElement = null;
      console.log("Cleared selected highlight");
      return;
    }
    selectedElement = element;
    var rect = element.getBoundingClientRect();
    console.log("Selected element rect:", rect);

    // 更新选中高亮框位置
    selectedBox.style.display = "block";
    selectedBox.style.left = "".concat(rect.left - 2, "px");
    selectedBox.style.top = "".concat(rect.top - 2, "px");
    selectedBox.style.width = "".concat(rect.width + 4, "px");
    selectedBox.style.height = "".concat(rect.height + 4, "px");

    // 更新选中标签位置和内容
    selectedLabel.style.display = "block";
    selectedLabel.textContent = "\u2713 <".concat(element.tagName.toLowerCase(), ">");

    // 计算标签位置，确保不超出视窗
    var labelTop = rect.top - 28;
    var labelLeft = rect.left;

    // 如果标签会超出顶部，显示在元素下方
    if (labelTop < 5) {
      labelTop = rect.bottom + 5;
    }

    // 如果标签会超出右侧，向左调整
    var labelWidth = selectedLabel.offsetWidth || 100; // 预估宽度
    if (labelLeft + labelWidth > window.innerWidth - 10) {
      labelLeft = window.innerWidth - labelWidth - 10;
    }
    selectedLabel.style.left = "".concat(Math.max(5, labelLeft), "px");
    selectedLabel.style.top = "".concat(labelTop, "px");
    console.log("Selected highlight positioned at:", {
      left: selectedBox.style.left,
      top: selectedBox.style.top,
      width: selectedBox.style.width,
      height: selectedBox.style.height
    });
  }
  function getElementSelector(element) {
    if (!(element instanceof Element)) throw new Error('Argument must be a DOM element');
    var segments = [];
    var current = element;
    while (current !== document.documentElement) {
      var selector = '';
      // 优先检查唯一ID
      if (current.id && document.querySelectorAll("#".concat(current.id)).length === 1) {
        segments.unshift("#".concat(current.id));
        break; // ID唯一，无需继续向上
      }

      // 生成类名选择器（取第一个有效类名）
      var classes = Array.from(current.classList).filter(function (c) {
        return !c.startsWith('js-');
      });
      var className = classes.length > 0 ? ".".concat(classes[0]) : '';

      // 生成位置索引（nth-child）
      var tag = current.tagName.toLowerCase();
      if (!className) {
        var siblings = Array.from(current.parentNode.children);
        var index = siblings.findIndex(function (el) {
          return el === current;
        }) + 1;
        selector = "".concat(tag, ":nth-child(").concat(index, ")");
      } else {
        selector = className;
      }
      segments.unshift(selector);
      current = current.parentElement;
    }

    // 处理根元素
    if (current === document.documentElement) {
      segments.unshift('html');
    }
    return segments.join(' > ');
  }

  // 获取元素文本内容
  function getElementText(element) {
    var _element$textContent;
    if (element.tagName === "INPUT") {
      return element.value || element.placeholder || "";
    }
    if (element.tagName === "TEXTAREA") {
      return element.value || element.placeholder || "";
    }
    var text = ((_element$textContent = element.textContent) === null || _element$textContent === void 0 ? void 0 : _element$textContent.trim()) || "";
    return text.length > 50 ? text.substring(0, 50) + "..." : text;
  }

  // 获取元素属性信息
  function getElementAttributes(element) {
    var attrs = {};
    for (var i = 0; i < element.attributes.length; i++) {
      var attr = element.attributes[i];
      attrs[attr.name] = attr.value;
    }
    return attrs;
  }

  // 鼠标悬停事件处理
  function handleMouseOver(e) {
    if (!highlightEnabled) return;
    var target = e.target;
    if (!target || target === overlay || target === highlightBox || target === tagLabel || target === selectedBox || target === selectedLabel) {
      return;
    }

    // 避免高亮 html 和 body 元素
    if (target === document.documentElement || target === document.body) {
      return;
    }

    // 如果是已选中的元素，不显示悬停高亮
    if (target === selectedElement) {
      highlightBox.style.display = "none";
      tagLabel.style.display = "none";
      return;
    }
    var rect = target.getBoundingClientRect();
    var selector = getElementSelector(target);
    var text = getElementText(target);
    var attributes = getElementAttributes(target);

    // 更新悬停高亮框位置
    highlightBox.style.display = "block";
    highlightBox.style.left = "".concat(rect.left - 2, "px");
    highlightBox.style.top = "".concat(rect.top - 2, "px");
    highlightBox.style.width = "".concat(rect.width + 4, "px");
    highlightBox.style.height = "".concat(rect.height + 4, "px");

    // 更新标签位置和内容
    tagLabel.style.display = "block";
    tagLabel.textContent = "<".concat(target.tagName.toLowerCase(), ">");

    // 计算标签位置，确保不超出视窗
    var labelTop = rect.top - 22;
    var labelLeft = rect.left;

    // 如果标签会超出顶部，显示在元素下方
    if (labelTop < 0) {
      labelTop = rect.bottom + 5;
    }

    // 如果标签会超出右侧，向左调整
    if (labelLeft + tagLabel.offsetWidth > window.innerWidth) {
      labelLeft = window.innerWidth - tagLabel.offsetWidth - 5;
    }
    tagLabel.style.left = "".concat(Math.max(0, labelLeft), "px");
    tagLabel.style.top = "".concat(labelTop, "px");

    // 发送消息到父窗口
    var elementInfo = {
      tagName: target.tagName.toLowerCase(),
      rect: {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        x: rect.x,
        y: rect.y
      },
      selector: selector,
      text: text,
      attributes: attributes,
      url: window.location.href,
      path: window.location.pathname,
      timestamp: Date.now()
    };
    try {
      window.parent.postMessage({
        type: "iframe-element-hover",
        data: elementInfo,
        source: "iframe-highlight-injector"
      }, "*");
    } catch (error) {
      console.warn("无法发送消息到父窗口:", error);
    }
  }

  // 鼠标离开事件处理
  function handleMouseOut(e) {
    if (!highlightEnabled) return;
    var relatedTarget = e.relatedTarget;

    // 如果鼠标移动到高亮相关元素上，不隐藏高亮
    if (relatedTarget && (relatedTarget === highlightBox || relatedTarget === tagLabel || relatedTarget === overlay || relatedTarget === selectedBox || relatedTarget === selectedLabel)) {
      return;
    }
    highlightBox.style.display = "none";
    tagLabel.style.display = "none";
    try {
      window.parent.postMessage({
        type: "iframe-element-hover",
        data: null,
        source: "iframe-highlight-injector"
      }, "*");
    } catch (error) {
      console.warn("无法发送消息到父窗口:", error);
    }
  }

  // 点击事件处理
  function handleClick(e) {
    var target = e.target;
    if (!target || target === overlay || target === highlightBox || target === tagLabel || target === selectedBox || target === selectedLabel) {
      return;
    }

    // 避免处理 html 和 body 元素
    if (target === document.documentElement || target === document.body) {
      return;
    }

    // 检查是否是交互元素，这些元素需要保留默认行为
    var isInteractiveElement = ['input', 'textarea', 'select', 'button', 'a'].includes(target.tagName.toLowerCase());

    // 如果高亮功能启用，对于非交互元素阻止默认行为和事件传播
    if (highlightEnabled) {
      e.preventDefault();
      e.stopPropagation();
    }
    var rect = target.getBoundingClientRect();
    var selector = getElementSelector(target);
    var text = getElementText(target);
    var attributes = getElementAttributes(target);
    console.log("Element clicked:", {
      tagName: target.tagName,
      selector: selector,
      rect: rect
    });

    // 立即更新选中高亮
    updateSelectedHighlight(target);

    // 隐藏悬停高亮，因为现在是选中状态
    highlightBox.style.display = "none";
    tagLabel.style.display = "none";
    var elementInfo = {
      tagName: target.tagName.toLowerCase(),
      rect: {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        x: rect.x,
        y: rect.y
      },
      selector: selector,
      text: text,
      attributes: attributes,
      url: window.location.href,
      path: window.location.pathname,
      timestamp: Date.now()
    };
    try {
      window.parent.postMessage({
        type: "iframe-element-click",
        data: elementInfo,
        source: "iframe-highlight-injector"
      }, "*");
    } catch (error) {
      console.warn("无法发送消息到父窗口:", error);
    }
  }

  // 监听来自父窗口的消息
  function handleParentMessage(event) {
    console.log("Received message from parent:", event.data);
    if (event.data.type === "iframe-highlight-toggle") {
      var enabled = event.data.enabled;
      console.log("Highlight toggle:", enabled);
      if (enabled) {
        enableHighlight();
      } else {
        disableHighlight();
      }
    } else if (event.data.type === "enable-iframe-highlight") {
      console.log("Enable iframe highlight");
      enableHighlight();
    } else if (event.data.type === "disable-iframe-highlight") {
      console.log("Disable iframe highlight");
      disableHighlight();
    } else if (event.data.type === "toggle-iframe-highlight") {
      var _enabled = event.data.enabled !== undefined ? event.data.enabled : !highlightEnabled;
      console.log("Toggle iframe highlight to:", _enabled);
      if (_enabled) {
        enableHighlight();
      } else {
        disableHighlight();
      }
    } else if (event.data.type === "update-selected-element") {
      var selector = event.data.selector;
      console.log("Update selected element with selector:", selector);
      if (selector) {
        try {
          var element = document.querySelector(selector);
          console.log("Found element by selector:", element);
          updateSelectedHighlight(element);
        } catch (error) {
          console.warn("Failed to select element:", error);
          updateSelectedHighlight(null);
        }
      } else {
        updateSelectedHighlight(null);
      }
    } else if (event.data.type === "clear-selected-element") {
      console.log("Clear selected element");
      updateSelectedHighlight(null);
    }
  }

  // 启用高亮功能
  function enableHighlight() {
    console.log("Enabling highlight");
    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);
    document.addEventListener("click", handleClick, true);
    highlightEnabled = true;
    overlay.style.display = "block";
  }

  // 禁用高亮功能
  function disableHighlight() {
    console.log("Disabling highlight");
    highlightEnabled = false;
    // 保持事件监听器，但通过 highlightEnabled 变量控制行为
    // 这样可以保留选中状态的显示
    highlightBox.style.display = "none";
    tagLabel.style.display = "none";
    // 不隐藏 selectedBox 和 selectedLabel，保留选中状态
  }

  // 完全禁用高亮功能（移除所有监听器）
  function fullyDisableHighlight() {
    console.log("Fully disabling highlight");
    highlightEnabled = false;
    document.removeEventListener("mouseover", handleMouseOver, true);
    document.removeEventListener("mouseout", handleMouseOut, true);
    document.removeEventListener("click", handleClick, true);
    overlay.style.display = "none";
    highlightBox.style.display = "none";
    tagLabel.style.display = "none";
    selectedBox.style.display = "none";
    selectedLabel.style.display = "none";
  }

  // 添加事件监听
  enableHighlight();
  window.addEventListener("message", handleParentMessage);

  // 暴露全局函数供外部调用
  window.__iframeHighlightControl = {
    enable: enableHighlight,
    disable: disableHighlight,
    fullyDisable: fullyDisableHighlight,
    isEnabled: function isEnabled() {
      return highlightEnabled;
    },
    getSelectedElement: function getSelectedElement() {
      return selectedElement;
    },
    updateSelected: updateSelectedHighlight,
    // 通过消息发送开关控制
    sendToggleMessage: function sendToggleMessage(enabled) {
      window.parent.postMessage({
        type: 'iframe-highlight-status',
        enabled: enabled || highlightEnabled,
        source: 'iframe-highlight-injector'
      }, '*');
    }
  };

  // 通知父窗口脚本已加载
  try {
    window.parent.postMessage({
      type: "iframe-highlight-ready",
      data: {
        url: window.location.href,
        userAgent: navigator.userAgent,
        timestamp: Date.now()
      },
      source: "iframe-highlight-injector"
    }, "*");
  } catch (error) {
    console.warn("无法发送就绪消息到父窗口:", error);
  }

  // 清理函数
  window.__iframeHighlightCleanup = function () {
    fullyDisableHighlight();
    window.removeEventListener("message", handleParentMessage);
    if (overlay.parentElement) {
      overlay.parentElement.removeChild(overlay);
    }
    delete window.__iframeHighlightInitialized;
    delete window.__iframeHighlightCleanup;
  };
})();

