// Game Data - Contains all the game content, scenarios, and quiz questions
const GameData = {
    // Game state
    currentScene: 'home',
    carbonScore: 50,
    maxCarbonScore: 100,
    badges: [],
    difficulty: 'normal',
    settings: {
        volume: 50,
        colorblindMode: false
    },

    // Character portraits (placeholder data URLs for demo)
    characters: {
        scientist: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="35" r="20" fill="%23FFE0BD"/><rect x="35" y="55" width="30" height="35" fill="%234A90E2"/><text x="50" y="85" text-anchor="middle" fill="white" font-size="12">👨‍🔬</text></svg>',
        farmer: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="35" r="20" fill="%23FFE0BD"/><rect x="35" y="55" width="30" height="35" fill="%23228B22"/><text x="50" y="85" text-anchor="middle" fill="white" font-size="12">👨‍🌾</text></svg>',
        mayor: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="35" r="20" fill="%23FFE0BD"/><rect x="35" y="55" width="30" height="35" fill="%23333"/><text x="50" y="85" text-anchor="middle" fill="white" font-size="12">👨‍💼</text></svg>',
        guide: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="35" r="20" fill="%23FFE0BD"/><rect x="35" y="55" width="30" height="35" fill="%234ECDC4"/><text x="50" y="85" text-anchor="middle" fill="white" font-size="12">🧭</text></svg>'
    },

    // Game scenes/levels
    scenes: {
        home: {
            title: "🏠 Home Base",
            description: "Welcome to your neighborhood! Your journey to become a climate hero starts here. Every small action in your daily life can make a difference to our planet's future.",
            background: "scene-home",
            character: "guide",
            characterName: "Climate Guide",
            dialogue: "Welcome, future climate hero! Your home is where your environmental journey begins. Every choice you make here affects your carbon footprint. Are you ready to start making a difference?",
            choices: [
                {
                    text: "💡 Check household energy usage",
                    carbonImpact: 5,
                    consequence: "You've learned about energy-efficient appliances and LED bulbs. Small changes add up!",
                    nextScene: "energy_quiz"
                },
                {
                    text: "🚗 Examine transportation options",
                    carbonImpact: 3,
                    consequence: "You considered walking, biking, or public transport for local trips.",
                    nextScene: "transport_choice"
                },
                {
                    text: "🥗 Review food choices",
                    carbonImpact: 4,
                    consequence: "You learned about the carbon footprint of different foods and chose more plant-based options.",
                    nextScene: "rural"
                }
            ]
        },

        rural: {
            title: "🌾 Rural Challenge",
            description: "You've arrived at a farming community dealing with climate impacts. Help the local farmer make sustainable choices that protect both the land and the climate.",
            background: "scene-rural",
            character: "farmer",
            characterName: "Farmer Martinez",
            dialogue: "My land has been in my family for generations, but the weather patterns are changing. I need help deciding how to adapt my farming practices to fight climate change while keeping my farm profitable.",
            choices: [
                {
                    text: "🌳 Plant trees for carbon sequestration",
                    carbonImpact: 8,
                    consequence: "Trees will absorb CO₂ for decades and provide habitat for wildlife!",
                    badge: "tree-planter",
                    nextScene: "forest_quiz"
                },
                {
                    text: "🚜 Implement sustainable farming practices",
                    carbonImpact: 6,
                    consequence: "Crop rotation and organic methods reduce chemical inputs and soil carbon loss.",
                    nextScene: "coastal"
                },
                {
                    text: "☀️ Install solar panels on farm buildings",
                    carbonImpact: 7,
                    consequence: "Clean energy reduces the farm's fossil fuel dependence!",
                    badge: "solar-pioneer",
                    nextScene: "renewable_quiz"
                }
            ]
        },

        coastal: {
            title: "🌊 Coastal Crisis",
            description: "A coastal city is experiencing rising sea levels and increased flooding. The community needs your help to implement both mitigation and adaptation strategies.",
            background: "scene-coastal",
            character: "mayor",
            characterName: "Mayor Chen",
            dialogue: "Our city faces immediate threats from sea-level rise and storm surges. We need both short-term protection and long-term climate solutions. What's your recommendation?",
            choices: [
                {
                    text: "🏗️ Build renewable energy infrastructure",
                    carbonImpact: 10,
                    consequence: "Offshore wind and tidal energy will power the city cleanly for generations!",
                    badge: "renewable-champion",
                    nextScene: "climate_quiz"
                },
                {
                    text: "🌿 Restore coastal wetlands",
                    carbonImpact: 8,
                    consequence: "Wetlands provide natural flood protection and carbon storage!",
                    badge: "ecosystem-protector",
                    nextScene: "polar"
                },
                {
                    text: "🚌 Develop green transportation network",
                    carbonImpact: 6,
                    consequence: "Electric buses and bike lanes reduce urban emissions significantly!",
                    nextScene: "polar"
                }
            ]
        },

        polar: {
            title: "🧊 Polar Ice Station",
            description: "At an Arctic research station, you witness firsthand the effects of global warming on polar ice. Scientists need your help interpreting climate data and planning research priorities.",
            background: "scene-polar",
            character: "scientist",
            characterName: "Dr. Arctic",
            dialogue: "The data we're collecting here shows alarming trends in ice melt and temperature rise. This research is crucial for understanding global climate impacts. How should we proceed?",
            choices: [
                {
                    text: "📊 Analyze ice core data for climate history",
                    carbonImpact: 5,
                    consequence: "Ice cores reveal how quickly climate can change and the urgency of action!",
                    nextScene: "data_quiz"
                },
                {
                    text: "🐧 Study wildlife adaptation to climate change",
                    carbonImpact: 4,
                    consequence: "Understanding ecosystem impacts helps us protect vulnerable species!",
                    badge: "wildlife-guardian",
                    nextScene: "summit"
                },
                {
                    text: "🛰️ Monitor global ice sheet changes via satellite",
                    carbonImpact: 6,
                    consequence: "Satellite data helps track global ice loss and sea level rise!",
                    nextScene: "summit"
                }
            ]
        },

        summit: {
            title: "🌍 International Climate Summit",
            description: "You're now at a global climate summit where world leaders are negotiating emission reduction targets. Your expertise and journey have earned you a voice in these crucial discussions.",
            background: "scene-summit",
            character: "guide",
            characterName: "Climate Guide",
            dialogue: "Congratulations! Your journey has brought you to the highest levels of climate diplomacy. The decisions made here will affect the entire planet. Use everything you've learned to help shape global climate policy.",
            choices: [
                {
                    text: "🎯 Advocate for aggressive emission reduction targets",
                    carbonImpact: 15,
                    consequence: "Your voice helps push for the 1.5°C target necessary to prevent catastrophic warming!",
                    badge: "climate-diplomat",
                    nextScene: "victory"
                },
                {
                    text: "💰 Promote green technology funding for developing nations",
                    carbonImpact: 12,
                    consequence: "International cooperation accelerates global clean energy transition!",
                    badge: "global-cooperator",
                    nextScene: "victory"
                },
                {
                    text: "📈 Push for transparent carbon tracking systems",
                    carbonImpact: 10,
                    consequence: "Accountability measures ensure countries meet their climate commitments!",
                    badge: "transparency-advocate",
                    nextScene: "victory"
                }
            ]
        },

        victory: {
            title: "🏆 Climate Hero Achievement",
            description: "Congratulations! You've completed your climate journey and earned the title of Climate Hero. Your actions and decisions have made a real difference in the fight against climate change.",
            background: "scene-summit",
            character: "guide",
            characterName: "Climate Guide",
            dialogue: "Amazing work! You've shown that individual actions, combined with systemic change, can create a sustainable future. Your journey doesn't end here – continue being a climate hero in your daily life!",
            choices: [
                {
                    text: "🔄 Start a new adventure",
                    carbonImpact: 0,
                    consequence: "Ready for another climate challenge?",
                    nextScene: "home"
                },
                {
                    text: "📚 Learn more about climate science",
                    carbonImpact: 2,
                    consequence: "Knowledge is power in the fight against climate change!",
                    nextScene: "home"
                }
            ]
        }
    },

    // Quiz questions organized by topic
    quizzes: {
        energy_quiz: {
            title: "Energy Challenge",
            questions: [
                {
                    question: "Which home heating system has the lowest carbon footprint?",
                    options: [
                        "Natural gas furnace",
                        "Electric heat pump",
                        "Oil heating",
                        "Electric baseboard heaters"
                    ],
                    correct: 1,
                    explanation: "Heat pumps are 3-4 times more efficient than traditional heating and can run on renewable electricity!"
                },
                {
                    question: "How much energy can LED bulbs save compared to incandescent bulbs?",
                    options: [
                        "10-20%",
                        "30-40%",
                        "50-60%",
                        "75-80%"
                    ],
                    correct: 3,
                    explanation: "LED bulbs use about 75-80% less energy and last much longer than incandescent bulbs!"
                }
            ]
        },

        transport_choice: {
            title: "Transportation Challenge",
            questions: [
                {
                    question: "Which transportation mode produces the least CO₂ per passenger kilometer?",
                    options: [
                        "Car (single occupancy)",
                        "Bus",
                        "Train",
                        "Bicycle"
                    ],
                    correct: 3,
                    explanation: "Bicycles produce zero direct emissions and are the most sustainable transport option!"
                },
                {
                    question: "How much can carpooling reduce your transportation carbon footprint?",
                    options: [
                        "10-15%",
                        "25-30%",
                        "40-50%",
                        "60-75%"
                    ],
                    correct: 2,
                    explanation: "Sharing rides can reduce individual transportation emissions by 40-50% or more!"
                }
            ]
        },

        forest_quiz: {
            title: "Forest & Carbon Challenge",
            questions: [
                {
                    question: "How much CO₂ can a mature tree absorb per year?",
                    options: [
                        "5-10 kg",
                        "20-25 kg",
                        "40-50 kg",
                        "100-150 kg"
                    ],
                    correct: 2,
                    explanation: "A mature tree can absorb 40-50 kg of CO₂ annually, making reforestation crucial for climate action!"
                },
                {
                    question: "What percentage of global CO₂ emissions do forests absorb annually?",
                    options: [
                        "5-10%",
                        "15-20%",
                        "25-30%",
                        "35-40%"
                    ],
                    correct: 2,
                    explanation: "Forests absorb about 25-30% of global CO₂ emissions, making their protection essential!"
                }
            ]
        },

        renewable_quiz: {
            title: "Renewable Energy Challenge",
            questions: [
                {
                    question: "Which renewable energy source has the lowest lifetime carbon emissions?",
                    options: [
                        "Solar photovoltaic",
                        "Wind power",
                        "Hydroelectric",
                        "Nuclear power"
                    ],
                    correct: 1,
                    explanation: "Wind power has one of the lowest lifecycle carbon footprints of all energy sources!"
                },
                {
                    question: "How much have solar panel costs decreased since 2010?",
                    options: [
                        "30-40%",
                        "50-60%",
                        "70-80%",
                        "85-90%"
                    ],
                    correct: 3,
                    explanation: "Solar costs have plummeted by 85-90% since 2010, making it the cheapest electricity source in many regions!"
                }
            ]
        },

        climate_quiz: {
            title: "Climate Science Challenge",
            questions: [
                {
                    question: "What is the main cause of current climate change?",
                    options: [
                        "Natural climate cycles",
                        "Solar radiation changes",
                        "Greenhouse gas emissions from human activities",
                        "Volcanic eruptions"
                    ],
                    correct: 2,
                    explanation: "Scientific consensus confirms that human greenhouse gas emissions are the primary driver of current climate change!"
                },
                {
                    question: "By how much has global average temperature risen since pre-industrial times?",
                    options: [
                        "0.5°C",
                        "1.1°C",
                        "2.0°C",
                        "3.5°C"
                    ],
                    correct: 1,
                    explanation: "Global temperatures have risen by approximately 1.1°C since pre-industrial times, approaching the critical 1.5°C threshold!"
                }
            ]
        },

        data_quiz: {
            title: "Climate Data Challenge",
            questions: [
                {
                    question: "Ice cores can provide climate data going back how far?",
                    options: [
                        "1,000 years",
                        "10,000 years",
                        "100,000 years",
                        "800,000+ years"
                    ],
                    correct: 3,
                    explanation: "Ice cores from Antarctica provide detailed climate records spanning over 800,000 years!"
                },
                {
                    question: "How fast is Arctic sea ice declining per decade?",
                    options: [
                        "5%",
                        "8%",
                        "13%",
                        "20%"
                    ],
                    correct: 2,
                    explanation: "Arctic sea ice is declining at approximately 13% per decade, one of the clearest signs of climate change!"
                }
            ]
        }
    },

    // Available badges
    badgeDefinitions: {
        'tree-planter': { emoji: '🌳', name: 'Tree Planter', description: 'Planted trees for carbon sequestration' },
        'solar-pioneer': { emoji: '☀️', name: 'Solar Pioneer', description: 'Championed solar energy adoption' },
        'renewable-champion': { emoji: '⚡', name: 'Renewable Champion', description: 'Advanced renewable energy infrastructure' },
        'ecosystem-protector': { emoji: '🌿', name: 'Ecosystem Protector', description: 'Protected natural ecosystems' },
        'wildlife-guardian': { emoji: '🐧', name: 'Wildlife Guardian', description: 'Studied and protected climate-vulnerable species' },
        'climate-diplomat': { emoji: '🎯', name: 'Climate Diplomat', description: 'Influenced global climate policy' },
        'global-cooperator': { emoji: '🤝', name: 'Global Cooperator', description: 'Promoted international climate cooperation' },
        'transparency-advocate': { emoji: '📈', name: 'Transparency Advocate', description: 'Advanced climate accountability measures' },
        'carbon-hero': { emoji: '🏆', name: 'Carbon Hero', description: 'Completed the climate adventure with high impact' }
    },

    // Difficulty settings
    difficultySettings: {
        easy: {
            quizTimeLimit: 45,
            carbonDecayRate: 0.1,
            hintAvailable: true
        },
        normal: {
            quizTimeLimit: 30,
            carbonDecayRate: 0.2,
            hintAvailable: false
        },
        hard: {
            quizTimeLimit: 20,
            carbonDecayRate: 0.3,
            hintAvailable: false
        }
    },

    // Sound effects and music tracks
    audio: {
        backgroundMusic: 'assets/audio/background.mp3',
        successSound: 'assets/audio/success.mp3',
        errorSound: 'assets/audio/error.mp3',
        clickSound: 'assets/audio/click.mp3',
        badgeSound: 'assets/audio/badge.mp3'
    }
};