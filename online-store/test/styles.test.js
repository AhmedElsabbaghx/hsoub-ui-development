import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const scss = fileURLToPath(new URL('../scss/', import.meta.url));

test('from mixin uses the breakpoints', () => {
  const { css } = sass.compileString('@use "mixins" as *; a { @include from(tablet) { color: red; } }', { loadPaths: [scss] });
  assert.match(css, /@media[^{]*48rem[^{]*\{\s*a\s*\{\s*color: red;/);
});
test('main.scss builds with responsive styles', () => {
  const { css } = sass.compile(`${scss}main.scss`);
  assert.match(css, /@media/);
  assert.match(css, /display: grid/);
});
