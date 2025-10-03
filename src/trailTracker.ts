import * as vscode from 'vscode';
import { TrailItem } from './extension';

export class TrailTracker implements vscode.Disposable {
    private trail: TrailItem[] = [];
    private isTrackingEnabled: boolean = true;
    private maxTrailSize: number = 50;
    private disposables: vscode.Disposable[] = [];
    private lastActiveEditor: vscode.TextEditor | undefined;
    private isNavigatingViaTrail: boolean = false;
    public onTrailChange?: () => void;

    constructor() {
        this.setupEventListeners();
        // Initialize with the current active editor if any
        this.lastActiveEditor = vscode.window.activeTextEditor;
    }

    private setupEventListeners() {
        // Listen for active editor changes (file switches)
        const onDidChangeActiveEditor = vscode.window.onDidChangeActiveTextEditor((editor) => {
            if (this.isTrackingEnabled && !this.isNavigatingViaTrail) {
                // If we had a previous editor and it's different from the new one, 
                // capture the position from the previous editor before switching
                if (this.lastActiveEditor && 
                    this.lastActiveEditor !== editor && 
                    this.lastActiveEditor.document.uri.scheme === 'file') {
                    this.addToTrail(this.lastActiveEditor);
                }
            }
            
            // Update the last active editor (can be undefined if all editors are closed)
            this.lastActiveEditor = editor;
            
            // Reset the trail navigation flag after a short delay
            if (this.isNavigatingViaTrail) {
                setTimeout(() => {
                    this.isNavigatingViaTrail = false;
                }, 100);
            }
        });

        // Listen for when editors are closed to capture position before closing
        const onDidCloseTextDocument = vscode.workspace.onDidCloseTextDocument((document) => {
            if (this.isTrackingEnabled && 
                !this.isNavigatingViaTrail &&
                this.lastActiveEditor && 
                this.lastActiveEditor.document === document &&
                document.uri.scheme === 'file') {
                this.addToTrail(this.lastActiveEditor);
            }
        });

        // Note: Removed cursor position tracking within the same file
        // Now only tracks when you actually switch files, not when scrolling within a file
        this.disposables.push(onDidChangeActiveEditor, onDidCloseTextDocument);
    }

    private addToTrail(editor: vscode.TextEditor) {
        const position = editor.selection.active;
        const document = editor.document;
        
        // Skip if document is not a file (e.g., untitled documents)
        if (document.uri.scheme !== 'file') {
            return;
        }
        
        // Get a preview of the current line
        const lineText = document.lineAt(position.line).text;
        const preview = lineText.trim().substring(0, 60) + (lineText.length > 60 ? '...' : '');

        const trailItem: TrailItem = {
            filePath: document.uri.fsPath,
            lineNumber: position.line + 1, // Convert to 1-based line number
            character: position.character + 1, // Convert to 1-based character position
            timestamp: Date.now(),
            preview: preview
        };

        // Check if we should add this item
        const lastItem = this.trail[this.trail.length - 1];
        
        // Only add if:
        // 1. It's a different file than the last entry, OR
        // 2. It's the same file but a significantly different line (more than 5 lines away)
        const shouldAdd = !lastItem || 
            lastItem.filePath !== trailItem.filePath || 
            Math.abs(lastItem.lineNumber - trailItem.lineNumber) > 5;

        if (shouldAdd) {
            // Remove any existing entry for the same file and line to avoid duplicates
            this.trail = this.trail.filter(item => 
                !(item.filePath === trailItem.filePath && item.lineNumber === trailItem.lineNumber)
            );

            // Add the new item
            this.trail.push(trailItem);

            // Limit trail size
            if (this.trail.length > this.maxTrailSize) {
                this.trail = this.trail.slice(-this.maxTrailSize);
            }

            // Notify that trail has changed
            if (this.onTrailChange) {
                this.onTrailChange();
            }
        }
    }

    private getCurrentTrailItem(editor: vscode.TextEditor): TrailItem {
        const position = editor.selection.active;
        const document = editor.document;
        const lineText = document.lineAt(position.line).text;
        const preview = lineText.trim().substring(0, 60) + (lineText.length > 60 ? '...' : '');

        return {
            filePath: document.uri.fsPath,
            lineNumber: position.line + 1,
            character: position.character + 1,
            timestamp: Date.now(),
            preview: preview
        };
    }

    public getTrail(): TrailItem[] {
        return [...this.trail].reverse(); // Return most recent first
    }

    public toggleTracking(): void {
        this.isTrackingEnabled = !this.isTrackingEnabled;
        vscode.commands.executeCommand('setContext', 'trailMarker.trackingEnabled', this.isTrackingEnabled);
        
        const status = this.isTrackingEnabled ? 'enabled' : 'disabled';
        vscode.window.showInformationMessage(`Trail tracking ${status}`);
    }

    public isTracking(): boolean {
        return this.isTrackingEnabled;
    }

    public clearTrail(): void {
        this.trail = [];
        vscode.window.showInformationMessage('Trail cleared');
        if (this.onTrailChange) {
            this.onTrailChange();
        }
    }

    public removeItem(item: TrailItem): void {
        this.trail = this.trail.filter(trailItem => 
            !(trailItem.filePath === item.filePath && 
              trailItem.lineNumber === item.lineNumber && 
              trailItem.timestamp === item.timestamp)
        );
        if (this.onTrailChange) {
            this.onTrailChange();
        }
    }

    public navigateToItem(item: TrailItem): void {
        // Set flag to indicate we're navigating via trail marker
        this.isNavigatingViaTrail = true;
        
        const uri = vscode.Uri.file(item.filePath);
        
        vscode.workspace.openTextDocument(uri).then(doc => {
            vscode.window.showTextDocument(doc).then(editor => {
                const position = new vscode.Position(item.lineNumber - 1, item.character - 1);
                editor.selection = new vscode.Selection(position, position);
                editor.revealRange(new vscode.Range(position, position), vscode.TextEditorRevealType.InCenter);
            }, (err: any) => {
                vscode.window.showErrorMessage(`Failed to show document: ${item.filePath}`);
                console.error('Show document error:', err);
                // Reset flag on error
                this.isNavigatingViaTrail = false;
            });
        }, (err: any) => {
            vscode.window.showErrorMessage(`Failed to open file: ${item.filePath}`);
            console.error('Open document error:', err);
            // Reset flag on error
            this.isNavigatingViaTrail = false;
        });
    }

    public dispose(): void {
        this.disposables.forEach(d => d.dispose());
    }
}
