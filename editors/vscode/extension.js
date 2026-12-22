// starts mlsp for .mettle files and stops it when the editor closes
const vscode = require('vscode');
const { LanguageClient, TransportKind } = require('vscode-languageclient/node');

let client;

function activate() {
  const settings = vscode.workspace.getConfiguration('mettle');
  const server = {
    command: settings.get('server.path') || 'mlsp',
    transport: TransportKind.stdio,
  };
  const options = {
    documentSelector: [{ scheme: 'file', language: 'mettle' }],
    initializationOptions: {
      compiler: settings.get('compiler'),
      stdlib: settings.get('stdlib'),
      importPaths: settings.get('importPaths'),
    },
  };

  client = new LanguageClient('mlsp', 'Mettle', server, options);
  return client.start();
}

function deactivate() {
  if (client) {
    return client.stop();
  }
  return undefined;
}

module.exports = { activate, deactivate };
