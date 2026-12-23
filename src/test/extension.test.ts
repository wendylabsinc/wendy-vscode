import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
import { analyticsDisabledEnv } from '../utilities/utilities';
// import * as myExtension from '../../extension';
import { WendyWorkspaceContext } from '../WendyWorkspaceContext';
import type { WendyCLI } from '../wendy-cli/wendy-cli';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});
});

suite('analyticsDisabledEnv', () => {
	test('sets WENDY_ANALYTICS to false', () => {
		assert.strictEqual(analyticsDisabledEnv().WENDY_ANALYTICS, 'false');
	});

	test('preserves the existing environment', () => {
		const originalPath = process.env.PATH;
		assert.strictEqual(analyticsDisabledEnv().PATH, originalPath);
	});

	test('does not mutate process.env', () => {
		analyticsDisabledEnv();
		assert.strictEqual(process.env.WENDY_ANALYTICS, undefined);
	});
});

// WDY-4630 B08: the Swift extension's API declares workspaceContext optional.
// Activation subscribed to it unconditionally and failed when it was missing.
suite('WendyWorkspaceContext', () => {
	test('is created when the Swift extension has no workspace context', () => {
		const context = { subscriptions: [] } as unknown as vscode.ExtensionContext;
		const output = vscode.window.createOutputChannel('wendy-test');
		const workspace = new WendyWorkspaceContext(context, output, {} as WendyCLI, undefined);
		try {
			assert.deepStrictEqual(workspace.folders, []);
			assert.strictEqual(context.subscriptions.length, 0);
		} finally {
			workspace.dispose();
			output.dispose();
		}
	});
});
