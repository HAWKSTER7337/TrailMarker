# Trail Marker

A VS Code extension that tracks your navigation history, allowing you to easily jump back to previously visited locations in your code.

## Features

- **Smart File Tracking**: Captures your exact cursor position when you leave a file, tracks when you switch between files
- **Trail Navigation**: When you click on a trail item to navigate back, it won't create new trail entries (prevents retracing clutter)
- **Integrated View**: Displays your navigation history in the Explorer panel alongside File Explorer and Open Editors
- **Quick Navigation**: Click on any trail item to jump back to that location
- **Individual Removal**: Right-click on any trail item to remove it individually
- **Clear All**: Clear the entire trail with one click
- **Toggle Tracking**: Enable/disable tracking as needed
- **File Type Icons**: Different icons for different file types (TypeScript, JavaScript, Python, etc.)
- **Line Previews**: See a preview of the code at each location
- **Context Menus**: Right-click support for both navigation and removal actions

## How to Use

1. **Install the Extension**: The extension will appear in the Explorer panel alongside your File Explorer and Open Editors
2. **Navigate Your Code**: As you switch between files, the extension captures the exact line you were on when leaving each file (scrolling within the same file won't create new trail entries)
3. **View Your Trail**: Look for "Trail Marker" in the Explorer panel to see your navigation history
4. **Jump Back**: Click on any item in the trail to navigate back to that location (this won't create new trail entries)
5. **Manage Your Trail**: 
   - Use the toggle button (eye icon) to enable/disable tracking
   - Use the clear button (clear-all icon) to remove all trail items
   - Right-click on individual items to navigate to them or remove them

## Commands

- `Trail Marker: Show Trail` - Focus the trail view
- `Trail Marker: Toggle Trail Tracking` - Enable/disable tracking
- `Trail Marker: Clear Trail` - Clear all trail items

## Configuration

The extension automatically limits the trail to 50 items to prevent performance issues. This can be modified in the source code if needed.

## Requirements

- VS Code 1.74.0 or higher

## Installation

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to build the extension
4. Press F5 to run the extension in a new Extension Development Host window

## Development

To modify or extend the extension:

1. Make changes to the TypeScript files in the `src` directory
2. Run `npm run compile` to compile changes
3. Reload the Extension Development Host window to see changes

## License

MIT
