# mlsp

mlsp is a language server for
[Mettle](https://github.com/The-Mettle-Project/Mettle), written in Mettle.
The same repo builds mfmt, the formatter mlsp uses for format requests.

## Build

```bash
mbuild build
mbuild test
```

The programs are `build/linux/debug/mlsp` and `build/linux/debug/mfmt`. Put
them on your PATH.

## mlsp

An editor starts `mlsp` with no arguments and talks to it over stdin and
stdout. In Emacs, the mode in
[tree-sit-mettle](../tree-sit-mettle/editors/emacs) registers it with
eglot.

mlsp answers these requests: diagnostics, document and workspace symbols,
folding, go to definition, hover, highlights, references, rename,
completion, signature help, inlay hints, quick fixes and formatting.

Errors and warnings come from the `mettle` compiler, which mlsp runs each
time you stop typing and each time you save. Inlay hints show the drops and
moves the compiler inserted, and the quick fixes are the compiler's own for
`@explicit` code.

mlsp finds `mettle` on your PATH. An editor can set these in
`initializationOptions`:

```text
compiler      path of the mettle program
stdlib        path of the stdlib folder
importPaths   extra folders to resolve imports from
```

## mfmt

```bash
mfmt src            # format every .mettle file under src
mfmt --check src    # list the files that would change, exit 1 if any
mfmt --stdin        # read stdin, write the result to stdout
```

mfmt changes whitespace only and keeps your line breaks.
[docs/format.md](docs/format.md) has the rules.

## Windows

`mbuild build -t windows` builds `mlsp.exe` and `mfmt.exe`. It needs a
Windows `mettle.exe` built from the current Mettle source, named in
`MBUILD_METTLE_WINDOWS`. The v0.17.0 release is too old.

Under wine, `mfmt.exe` passes the 262 formatter checks and `mlsp.exe`
passes the 39 sessions. Neither has been run on a Windows machine.

## What doesn't work yet

Rename refuses a struct field when a struct literal that names it sits in
an `if` or `switch` arm or in a closure, because mlsp cannot tell the
literal's type there.

A name inside a struct literal in those three places has no definition or
hover.

## License

Apache 2.0. See [LICENSE](LICENSE).
