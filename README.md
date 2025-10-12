# 🍓 Fruit Harvest Visualizer

A visual implementation of the classic LeetCode "Maximum Fruits Harvested After At Most K Steps" problem. This interactive web application helps you understand the optimal path-finding algorithm by visualizing the boy's movement and fruit collection process.

## 🎯 Problem Description

This visualizer solves the problem where:
- A boy starts at position `startPos` on a number line
- There are fruits at various positions with different quantities
- The boy can move at most `k` steps total
- The goal is to collect the maximum number of fruits possible

## ✨ Features

- **Interactive Visualization**: Watch the boy move and collect fruits in real-time
- **Optimal Path Finding**: Automatically calculates the best route to maximize fruit collection
- **Customizable Input**: Modify fruits array, start position, and step limit
- **Smooth Animations**: CSS transitions provide smooth movement visualization
- **Real-time Feedback**: See fruits being collected and total count updated

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required!

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process or installation needed.

## 🎮 How to Use

1. **Input Fruits Array**: Enter fruits in the format `[[position, quantity], ...]`
   - Example: `[[2,8],[6,3],[8,6]]` means 8 fruits at position 2, 3 fruits at position 6, etc.

2. **Set Start Position**: Enter the boy's starting position (default: 5)

3. **Set Max Steps**: Enter the maximum number of steps allowed (default: 4)

4. **Click "Start Game"**: Watch the visualization begin!

## 🧮 Algorithm Explanation

The visualizer implements an optimal solution using a **sliding window approach**:

1. **Generate All Possible Intervals**: Consider all possible ranges `[left, right]` that include the start position
2. **Calculate Movement Cost**: For each interval, calculate the minimum steps required:
   - Option 1: Go left first, then right
   - Option 2: Go right first, then left
3. **Filter Valid Intervals**: Only consider intervals where the movement cost ≤ k steps
4. **Find Maximum Fruits**: Among valid intervals, select the one with maximum fruit count
5. **Animate Optimal Path**: Visualize the chosen path with smooth animations

### Time Complexity
- **O(n²)** where n is the number of unique positions
- **O(n)** space complexity for storing positions and fruits

## 📁 Project Structure

```
leetcodeHardVisualizer/
├── index.html          # Main HTML file with UI
├── style.css           # CSS styles and animations
├── app.js              # Core algorithm and visualization logic
└── README.md           # This file
```

## 🎨 Visual Elements

- **Blue Circle**: Represents the boy character
- **Red Boxes**: Show fruit quantities at each position
- **Grayed Out Boxes**: Indicate collected fruits
- **Position Labels**: Display the position numbers
- **Status Display**: Shows total fruits collected

## 🔧 Customization

### Adding More Fruits
Simply modify the fruits array input:
```javascript
// Example with more fruits
[[1,5],[3,2],[4,7],[6,1],[8,9],[10,3]]
```

### Changing Animation Speed
Modify the CSS transition duration in `style.css`:
```css
.boy {
    transition: left 0.5s ease; /* Change 0.5s to adjust speed */
}
```

### Styling Modifications
- **Boy Color**: Change `background: blue` in `.boy` class
- **Fruit Colors**: Modify `background-color: #f88` in `.fruit` class
- **Container**: Adjust `#game-container` for layout changes

## 🧪 Test Cases

Try these example inputs to see different scenarios:

### Example 1: Basic Case
- Fruits: `[[2,8],[6,3],[8,6]]`
- Start Position: `5`
- Max Steps: `4`
- **Expected**: Collects fruits at positions 2, 6, 8 (total: 17)

### Example 2: Limited Steps
- Fruits: `[[1,10],[3,5],[7,8]]`
- Start Position: `5`
- Max Steps: `2`
- **Expected**: Can only reach nearby positions

### Example 3: Single Direction
- Fruits: `[[1,5],[2,3],[3,7]]`
- Start Position: `5`
- Max Steps: `6`
- **Expected**: Goes left to collect all fruits

## 🤝 Contributing

Feel free to contribute to this project by:
- Adding new features (pause/resume, step-by-step mode)
- Improving the UI/UX design
- Adding more test cases
- Optimizing the algorithm
- Adding sound effects or better animations

## 📝 License

This project is open source and available under the MIT License.

## 🎓 Educational Value

This visualizer is perfect for:
- **Students** learning dynamic programming and greedy algorithms
- **Interview Preparation** for understanding the problem visually
- **Algorithm Visualization** for educational purposes
- **Code Review** to understand optimal solutions

## 🔗 Related LeetCode Problems

- [Maximum Fruits Harvested After At Most K Steps](https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/)
- Similar sliding window problems
- Two-pointer technique applications

---

**Happy Coding! 🚀** 

*Built with ❤️ for the LeetCode community*
