# What mfmt changes

mfmt changes whitespace and nothing else. It keeps every line break you
wrote, because a line break can end a statement in Mettle. It has one style
and no options.

A file with an unterminated string or comment is left alone.

## Lines

Tabs in indentation become spaces. Spaces at the end of a line go. Two or
more blank lines become one. A blank line right after `{` or right before
`}` goes. The file ends with one line ending. A file that uses CRLF keeps
CRLF.

## Indentation

Each open `{` indents by 2. A closing bracket sits under the line that
opened it.

```mettle
fn sum(values: int32[]) -> int32 {
  var total: int32 = 0;
  for v in values {
    total = total + v;
  }
  return total;
}
```

`case` and `default` sit one level inside their `switch` or `match`. A case
body without braces sits one level below its label.

Inside `(` or `[`, a line goes one level in when the opener ends its line:

```mettle
var xs: int32[3] = [
  1,
  2,
  3
];
```

When text follows the opener, a line that you aligned under that text stays
aligned, even when the opener moves. A line that you did not align keeps
its distance from the opener's line.

```mettle
var r: int32 = mix(1,
                   2,
    3);
```

A statement split across lines keeps the distance you gave its later lines,
and gets 4 when you gave none.

```mettle
var total: float64 = base +
    first(i) +
    second(i);
```

The body of an `if`, `else` or `while` written without braces sits one
level below it, and its `else` sits under the `if`.

```mettle
if (count > limit)
  count = limit
else
  count = count + 1;
```

A `//` comment that starts in the first column stays there. Other comment
lines follow the code around them.

## Spacing

One space goes after `,` and after the `:` of a declaration, and none
before them. One space goes on each side of a binary or assignment operator
and of the `->` in a signature. No space follows a prefix operator, sits
inside `( )` or `[ ]`, or comes between a function name and its `(`. One
space follows `if`, `while`, `for`, `switch`, `match` and `return`, and one
comes before a `{` that opens a block. Braces on one line get a space
inside: `{ x: 1, y: 2 }`.

```mettle
fn scale(p: Point*, k: int32) -> int32 {
  p->x = p->x * k;
  return -p->x + (int32)k;
}
```

Where mfmt cannot tell what a token is, it leaves the spacing as you wrote
it. That covers a `*` or `&` at the start of a line and the `? :` pair.

## What is never touched

The inside of string and character literals, including the code inside
`{}` in a string. The inside of block comments. The text of a line comment.
The body of an `asm` block.
