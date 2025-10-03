import * as vscode from 'vscode';
import { TrailTracker } from './trailTracker';
import { TrailProvider } from './trailProvider';

let trailTracker: TrailTracker;
let trailProvider: TrailProvider;

export function activate(context: vscode.ExtensionContext) {
    console.log('Trail Marker extension is now active!');

    // Initialize the trail tracker
    trailTracker = new TrailTracker();
    
    // Initialize the trail provider for the tree view
    trailProvider = new TrailProvider(trailTracker);
    
    // Register the tree data provider
    const treeView = vscode.window.createTreeView('trailMarkerView', {
        treeDataProvider: trailProvider,
        showCollapseAll: false
    });

    // Listen for trail changes and refresh the view
    trailTracker.onTrailChange = () => {
        trailProvider.refresh();
    };

    // Register commands
    const showTrailCommand = vscode.commands.registerCommand('trailMarker.showTrail', () => {
        vscode.commands.executeCommand('trailMarkerView.focus');
    });

    const toggleTrackingCommand = vscode.commands.registerCommand('trailMarker.toggleTracking', () => {
        trailTracker.toggleTracking();
        trailProvider.refresh();
    });

    const clearTrailCommand = vscode.commands.registerCommand('trailMarker.clearTrail', () => {
        trailTracker.clearTrail();
        trailProvider.refresh();
    });

    const removeItemCommand = vscode.commands.registerCommand('trailMarker.removeItem', (item: TrailItem) => {
        trailTracker.removeItem(item);
        trailProvider.refresh();
    });

    const navigateToItemCommand = vscode.commands.registerCommand('trailMarker.navigateToItem', (item: TrailItem) => {
        trailTracker.navigateToItem(item);
    });

    const addCurrentLocationCommand = vscode.commands.registerCommand('trailMarker.addCurrentLocation', () => {
        trailTracker.addCurrentLocation();
    });

    // Add commands to context
    context.subscriptions.push(
        showTrailCommand,
        toggleTrackingCommand,
        clearTrailCommand,
        removeItemCommand,
        navigateToItemCommand,
        addCurrentLocationCommand,
        trailTracker
    );

    // Set initial context for tracking state
    vscode.commands.executeCommand('setContext', 'trailMarker.trackingEnabled', trailTracker.isTracking());
}

export function deactivate() {
    if (trailTracker) {
        trailTracker.dispose();
    }
}

export interface TrailItem {
    filePath: string;
    lineNumber: number;
    character: number;
    timestamp: number;
    preview: string;
}
