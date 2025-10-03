# Trail Marker

A VS Code extension that tracks your navigation history, allowing you to easily jump back to previously visited locations in your code.

## Features

- **Smart File Tracking**: Captures your exact cursor position when you leave a file, tracks when you switch between files
- **Trail Navigation**: When you click on a trail item to navigate back, it won't create new trail entries (prevents retracing clutter)
- **Integrated View**: Displays your navigation history in the Search panel alongside search results and references
- **Quick Navigation**: Click on any trail item to jump back to that location
- **Individual Removal**: Right-click on any trail item to remove it individually
- **Clear All**: Clear the entire trail with one click
- **Toggle Tracking**: Enable/disable tracking as needed (view remains visible when disabled)
- **Manual Bookmarking**: Add current location to trail with a single click
- **Smart Context Preservation**: Manual bookmarks more than 10 lines away are preserved and added in correct order when leaving the file
- **File Type Icons**: Different icons for different file types (TypeScript, JavaScript, Python, etc.)
- **Line Previews**: See a preview of the code at each location
- **Context Menus**: Right-click support for both navigation and removal actions

## How to Use

1. **Install the Extension**: The extension will appear in the Search panel alongside search results and references
2. **Navigate Your Code**: As you switch between files, the extension captures the exact line you were on when leaving each file (scrolling within the same file won't create new trail entries)
3. **View Your Trail**: Look for "Trail Marker" in the Search panel to see your navigation history
4. **Jump Back**: Click on any item in the trail to navigate back to that location (this won't create new trail entries)
5. **Manage Your Trail**: 
   - Use the bookmark button (bookmark icon) to manually add your current location
   - If you bookmark a location more than 10 lines away from the last trail entry, it will be preserved and added in the correct order when you leave the file
   - Use the toggle button (eye icon) to enable/disable tracking
   - Use the clear button (clear-all icon) to remove all trail items
   - Right-click on individual items to navigate to them or remove them

## Commands

- `Trail Marker: Show Trail` - Focus the trail view
- `Trail Marker: Add Current Location` - Manually add current location to trail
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
