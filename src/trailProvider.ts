import * as vscode from 'vscode';
import { TrailItem } from './extension';
import { TrailTracker } from './trailTracker';

export class TrailProvider implements vscode.TreeDataProvider<TrailItem> {
    private _onDidChangeTreeData: vscode.EventEmitter<TrailItem | undefined | null | void> = new vscode.EventEmitter<TrailItem | undefined | null | void>();
    readonly onDidChangeTreeData: vscode.Event<TrailItem | undefined | null | void> = this._onDidChangeTreeData.event;

    constructor(private trailTracker: TrailTracker) {}

    refresh(): void {
        this._onDidChangeTreeData.fire();
    }

    getTreeItem(element: TrailItem): vscode.TreeItem {
        const fileName = element.filePath.split('/').pop() || element.filePath;
        const treeItem = new vscode.TreeItem(
            `${fileName}:${element.lineNumber}`,
            vscode.TreeItemCollapsibleState.None
        );

        treeItem.description = element.preview;
        treeItem.tooltip = `${element.filePath}:${element.lineNumber}:${element.character}\n${element.preview}`;
        treeItem.command = {
            command: 'trailMarker.navigateToItem',
            title: 'Navigate to location',
            arguments: [element]
        };

        // Add context menu for removing individual items
        treeItem.contextValue = 'trailItem';
        
        // Add resource URI for better integration with VS Code
        treeItem.resourceUri = vscode.Uri.file(element.filePath);
        
        // Add icon based on file type
        const fileExtension = element.filePath.split('.').pop()?.toLowerCase();
        if (fileExtension) {
            switch (fileExtension) {
                case 'ts':
                case 'tsx':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-class');
                    break;
                case 'js':
                case 'jsx':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-function');
                    break;
                case 'py':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-method');
                    break;
                case 'html':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-html');
                    break;
                case 'css':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-color');
                    break;
                case 'json':
                    treeItem.iconPath = new vscode.ThemeIcon('symbol-object');
                    break;
                default:
                    treeItem.iconPath = new vscode.ThemeIcon('file');
            }
        } else {
            treeItem.iconPath = new vscode.ThemeIcon('file');
        }

        return treeItem;
    }

    getChildren(element?: TrailItem): Promise<TrailItem[]> {
        if (!element) {
            const trail = this.trailTracker.getTrail();
            return Promise.resolve(trail);
        }
        return Promise.resolve([]);
    }
}
