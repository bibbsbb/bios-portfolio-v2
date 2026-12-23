// Writes the letterhead for personal replies as a template, with the pictures it needs beside it.
// node --experimental-strip-types scripts/reply-email.mjs <folder>
// The template goes into a Gmail draft: the one paragraph that says LETTER is repeated for each paragraph, and the pictures are attached inline.
import { copyFileSync, writeFileSync } from 'node:fs';
import { letterEmail } from '../lib/email-design.ts';

const folder = process.argv[2];
if (!folder) throw new Error('Say which folder to write to.');
const files = ['masthead.png', 'foot.png'];
writeFileSync(`${folder}/reply.html`, letterEmail(['LETTER'], (file) => `cid:att${files.indexOf(file)}`, false));
for (const file of files) copyFileSync(new URL(`../public/email/${file}`, import.meta.url), `${folder}/${file}`);
