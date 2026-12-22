# mlsp

mlsp is a language server for
[Mettle](https://github.com/The-Mettle-Project/Mettle), written in Mettle.
It gives an editor errors as you type, go to definition, hover, completion,
rename and formatting.

## Install

You need the Mettle compiler and
[mbuild](https://github.com/Lex-Dellimere/mbuild). mlsp builds against
[mfmt](https://github.com/Lex-Dellimere/mfmt), which comes with it as a git
submodule:

```bash
git clone --recursive https://github.com/Lex-Dellimere/mlsp.git
cd mlsp
mbuild build
cp build/linux/debug/mlsp ~/.local/bin/
```

In a clone made without `--recursive`, run `git submodule update --init`
before the build.

## Use

An editor starts `mlsp` with no arguments and talks to it over stdin and
stdout. [docs/editors.md](docs/editors.md) sets it up in VS Code, Neovim,
Helix, Emacs and Sublime Text.

mlsp answers these requests: diagnostics, document and workspace symbols,
folding, go to definition, hover, highlights, references, rename,
completion, signature help, inlay hints, quick fixes and formatting.

Errors and warnings come from the `mettle` compiler, which mlsp runs each
time you stop typing and each time you save. Inlay hints show the drops
the compiler inserted, and the quick fixes are the compiler's own for
`@explicit` code. Formatting uses the mfmt library.

When the check of one open file finds an error in a file it imports, mlsp
shows the error in that imported file until a check of the importer stops
finding it. Saving the imported file checks its open importers again.

mlsp finds `mettle` on your PATH. An editor can set these in
`initializationOptions`:

```text
compiler      path of the mettle program
stdlib        path of the stdlib folder
importPaths   extra folders to resolve imports from
```

## Test

```bash
mbuild test
```

It replays the 40 recorded editor sessions in `tests/sessions` against the
built server.

## Windows

`mbuild build -t windows` builds `mlsp.exe`. It needs a Windows `mettle.exe`
built from the current Mettle source, named in `MBUILD_METTLE_WINDOWS`.
It has been run under wine and has not been run on a Windows machine.

## What doesn't work yet

Rename refuses a struct field when a struct literal that names it sits in
an `if` or `switch` arm or in a closure, because mlsp cannot tell the
literal's type there. A name inside such a literal has no definition or
hover.

Do not build with `mbuild build -r` on the current compiler. Its release
mode check runs the program's file functions on made up inputs, which
leaves stray files in the folder, and then the optimizer crashes. The debug
build is the one to use.

## License

Apache 2.0. See [LICENSE](LICENSE).
