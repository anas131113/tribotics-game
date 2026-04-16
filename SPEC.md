# Realistic Robot Mission Simulator - Specification

## Project Overview
- **Project Name**: Realistic Robot Mission Simulator
- **Type**: Interactive web simulation / educational experience
- **Core Functionality**: Users design and deploy robots for real-world extreme environments, making engineering decisions based on actual robotics applications
- **Target Users**: Students, robotics enthusiasts, engineering learners

## Concept & Vision
A premium, immersive robot-building simulator that makes users feel like real aerospace and marine engineers. The experience combines stunning real-world visuals with authentic engineering decision-making, showing how AI-powered robots tackle humanity's most challenging environments—from hydrothermal vents to the Martian surface.

## Design Language

### Aesthetic Direction
Industrial-tech meets cinematic immersion. Think NASA control rooms meets premium automotive configurators. Clean, dark interface that lets stunning backgrounds shine through.

### Color Palette
- **Primary**: `#00D4FF` (Electric Cyan)
- **Secondary**: `#FF6B35` (Warning Orange)
- **Accent**: `#00FF88` (Success Green)
- **Background Dark**: `#0A0E14` (Deep Space)
- **Surface**: `#151B24` (Carbon Panel)
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#8B9CAF`
- **Error**: `#FF4757`

### Typography
- **Headings**: 'Orbitron', sans-serif (futuristic, tech feel)
- **Body**: 'Inter', sans-serif (clean, readable)
- **Monospace**: 'JetBrains Mono' (data displays)

### Spatial System
- Base unit: 8px
- Component cards: 16px padding
- Section spacing: 48px
- Border radius: 12px (cards), 8px (buttons)

### Motion Philosophy
- Smooth fade-ins (400ms ease-out) for content sections
- Scale hover effects (1.02) on interactive cards
- Pulse animations on selected items
- Slide transitions between phases

## Layout & Structure

### Page Phases
1. **Mission Briefing** - Environment intro with video background
2. **Component Selection** - Categorized selection interface
3. **AI Integration Section** - Showcasing AI in robotics
4. **Results** - Score, robot visualization, feedback

### Visual Pacing
- Full-viewport immersive backgrounds
- Floating card interface over backgrounds
- Progress indicator showing selection status
- Sticky navigation for component categories

## Missions & Environments

### Mission 1: Deep-Sea Exploration
- **Environment**: Hydrothermal vents (depth: 3000m)
- **Background**: Real underwater footage/image
- **Correct Components**:
  - Sensors: Sonar, Thermal Camera
  - Locomotion: Thrusters
  - Power: Nuclear RTG
  - Armor: Reinforced Carbon-Carbon (RCC)

### Mission 2: Mars Surface Exploration
- **Environment**: Martian surface
- **Background**: Mars landscape imagery
- **Correct Components**:
  - Sensors: LiDAR, Thermal Camera
  - Locomotion: Wheels
  - Power: Solar Panels
  - Armor: Titanium

### Mission 3: Arctic Research
- **Environment**: Arctic ice shelf
- **Background**: Arctic landscape
- **Correct Components**:
  - Sensors: LiDAR, Ultrasonic
  - Locomotion: Tracks
  - Power: Battery
  - Armor: Carbon Fiber

### Mission 4: Desert Exploration
- **Environment**: Sahara-style desert
- **Background**: Desert landscape
- **Correct Components**:
  - Sensors: Thermal Camera, IMU
  - Locomotion: Wheels
  - Power: Solar Panels
  - Armor: Titanium

## Component System

### Sensors (Select 2)
| Component | Weight | Valid For |
|-----------|--------|-----------|
| Sonar | 12% | Deep-Sea, Arctic |
| LiDAR | 12% | Mars, Arctic, Desert |
| Thermal Camera | 12% | Deep-Sea, Mars, Desert |
| IMU | 12% | Mars, Desert, Arctic |
| Ultrasonic | 12% | Arctic |

### Locomotion (Select 1)
| Component | Weight | Valid For |
|-----------|--------|-----------|
| Wheels | 25% | Mars, Desert |
| Tracks | 25% | Arctic, Desert |
| Thrusters | 25% | Deep-Sea |
| Legs | 25% | Mars, Arctic |

### Power (Select 1)
| Component | Weight | Valid For |
|-----------|--------|-----------|
| Battery | 25% | Arctic |
| Nuclear RTG | 25% | Deep-Sea, Space |
| Solar Panels | 25% | Mars, Desert |
| Tethered Cable | 25% | Arctic |

### Armor (Select 1)
| Component | Weight | Valid For |
|-----------|--------|-----------|
| Titanium | 25% | Mars, Desert |
| Carbon Fiber | 25% | Arctic |
| RCC | 25% | Deep-Sea |

## Scoring System

### Weight Distribution
- Sensor 1: 20%
- Sensor 2: 15%
- Locomotion: 25%
- Power: 25%
- Armor: 15%
- **Total: 100%**

### Logic
```
For each component:
  IF selected component is correct for mission:
    score += component_weight
  ELSE:
    score += 0

Final Score = score (percentage)
```

## Features & Interactions

### Mission Selection
- Grid of mission cards with hover effects
- Click to select and proceed
- Each card shows environment preview

### Component Selection
- Category tabs with selection counters
- Exactly 2 sensors required (visual indicator)
- Radio buttons for single-select categories
- Checkboxes for multi-select (sensors only)
- Real-time validation feedback

### AI Integration Section
- Animated backgrounds showing AI in action
- Cards explaining AI applications:
  - Autonomous navigation
  - Real-time obstacle avoidance
  - Adaptive learning
  - Sensor fusion

### Results Display
- Animated score counter
- Real robot image matching mission
- Dynamic feedback message based on score
- Correct answers revealed
- "Try Again" or "New Mission" options

## Component Inventory

### Mission Card
- **Default**: Dark surface with border
- **Hover**: Glow effect, slight scale
- **Selected**: Cyan border, checkmark

### Selection Card
- **Default**: Surface color, icon + label
- **Hover**: Lighter background
- **Selected**: Cyan border, pulse animation
- **Disabled**: Grayed out (when category full)

### Progress Indicator
- 5 dots representing selections
- Empty (not selected), Filled (selected)

### Score Display
- Large percentage with counting animation
- Color-coded (green ≥80%, yellow 50-79%, red <50%)

## Technical Approach

### Stack
- Single HTML file with embedded CSS/JS
- No external frameworks (vanilla JS)
- CSS Grid and Flexbox for layout
- CSS custom properties for theming
- IntersectionObserver for scroll animations

### Data Structure
```javascript
const missions = {
  id: string,
  name: string,
  background: string (image URL),
  videoBg: string (optional video),
  correctComponents: {
    sensors: [string, string],
    locomotion: string,
    power: string,
    armor: string
  }
}

const components = {
  sensors: [{id, name, description, icon}],
  locomotion: [...],
  power: [...],
  armor: [...]
}

const weights = {
  sensor1: 20,
  sensor2: 15,
  locomotion: 25,
  power: 25,
  armor: 15
}
```

### State Management
- Simple object-based state
- Phase tracking (mission → selection → results)
- Selection validation on each change
