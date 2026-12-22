# Editor setup

Each editor needs `mlsp` on your PATH. The files for each editor are in
[`editors/`](../editors). Highlighting in Neovim, Helix and Emacs comes from
[m-tree-sitter](https://github.com/Lex-Dellimere/m-tree-sitter); VS Code and
Sublime Text use the syntax files in `editors/`.

Any other editor with a language server client works too: start `mlsp` with
no arguments, give it files ending in `.mettle` with the language id
`mettle`, and it talks over stdin and stdout.

## VS Code

```bash
cd editors/vscode
npm install
npm run package
code --install-extension mlsp-0.1.0.vsix
```

The settings `mettle.server.path`, `mettle.compiler`, `mettle.stdlib` and
`mettle.importPaths` set where mlsp and the compiler are.

## Neovim

Neovim 0.11 or later. Add the folder to your runtimepath in `init.lua`:

```lua
vim.opt.runtimepath:append('/path/to/mlsp/editors/neovim')
```

With lazy.nvim, add `{ dir = '/path/to/mlsp/editors/neovim' }` to your
plugins instead. `.mettle` files then get the `mettle` file type and mlsp
starts when you open one.

For highlighting, build the parser into Neovim's data folder:

```bash
git clone https://github.com/Lex-Dellimere/m-tree-sitter.git
cd m-tree-sitter
mkdir -p ~/.local/share/nvim/site/parser ~/.local/share/nvim/site/queries/mettle
cc -O2 -shared -fPIC -Isrc src/parser.c src/scanner.c \
  -o ~/.local/share/nvim/site/parser/mettle.so
cp queries/*.scm ~/.local/share/nvim/site/queries/mettle/
```

## Helix

```bash
mkdir -p ~/.config/helix
cat editors/helix/languages.toml >> ~/.config/helix/languages.toml
```

For highlighting, build the parser into Helix's runtime folder:

```bash
git clone https://github.com/Lex-Dellimere/m-tree-sitter.git
cd m-tree-sitter
mkdir -p ~/.config/helix/runtime/grammars ~/.config/helix/runtime/queries/mettle
cc -O2 -shared -fPIC -Isrc src/parser.c src/scanner.c \
  -o ~/.config/helix/runtime/grammars/mettle.so
cp queries/*.scm ~/.config/helix/runtime/queries/mettle/
```

`hx --health mettle` lists the server, the parser and the queries it found.

## Emacs

Emacs 30.1 or later. Follow the Emacs steps in
[m-tree-sitter](https://github.com/Lex-Dellimere/m-tree-sitter#emacs). Its
mode registers mlsp with eglot, and `M-x eglot` in a `.mettle` buffer starts
it.

## Sublime Text

Install the `LSP` package with Package Control. Copy
`editors/sublime/Mettle.sublime-syntax` into your `Packages/User` folder, and
add the `mlsp` client from `editors/sublime/LSP.sublime-settings` to
Preferences > Package Settings > LSP > Settings.
