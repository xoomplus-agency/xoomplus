/**
 * Run: npx --yes tsx src/lib/wp-content-headings.test.ts
 */
import assert from 'node:assert/strict';
import { enhanceTables } from './enhance-post-html.ts';
import { cleanWpPostHtml } from './wp-content.ts';

const html = [
	'<p>Intro</p>',
	'<ul><li><h4>Scrapbook &amp; Mixed Media Collage</h4></li></ul>',
	'<ul><li><h3>1. AI-Powered Design</h3></li></ul>',
	'<ul><li><h3>- Flat Design Overkill</h3></li></ul>',
	'<h3>2. Bold Minimalism</h3>',
	'<ul><li><p>Real list item</p></li></ul>',
].join('');

const out = cleanWpPostHtml(html);
console.log(out);

assert.match(out, /<h4>Scrapbook &amp; Mixed Media Collage<\/h4>/);
assert.ok(!out.includes('<ul><li><h4>'), 'heading must not stay inside ul/li');
assert.match(out, /<h3>1\. AI-Powered Design<\/h3>/);
assert.match(out, /<h3>Flat Design Overkill<\/h3>/);
assert.match(out, /<h3>2\. Bold Minimalism<\/h3>/);
assert.match(out, /<ul><li><p>Real list item<\/p><\/li><\/ul>/);
assert.ok(!/<h3>- /.test(out));

const headings = [
	'<h1 id="speed">1. It Improves Website Speed and Performance</h1>',
	'<h2 id="user-experience">2. Better User Experience</h2>',
	'<h3 id="seo">10. Improved SEO Performance</h3>',
	'<h4 id="overview">What Is Website Optimization?</h4>',
	'<h5 id="examples"><strong>02.</strong> <em>Examples</em></h5>',
	'<h6 id="details">2.1) Supporting Details</h6>',
].join('');
assert.equal(cleanWpPostHtml(headings), headings);

const orderedHeading =
	'<ol><li><h3 id="hosting-speed"><b>It Improves Website Speed and Performance</b></h3></li></ol>';
assert.equal(enhanceTables(cleanWpPostHtml(orderedHeading)), orderedHeading);

const jumpLink = '<p><a href="#speed">Jump to website speed</a></p>';
const rendered = enhanceTables(cleanWpPostHtml(headings + jumpLink));
const renderedHeadings = headings
	.replace('<h1 id="speed">', '<h2 id="speed" class="post-h1">')
	.replace('</h1>', '</h2>');
assert.equal(
	rendered,
	renderedHeadings + '<p><a href="/" data-scroll-target="speed">Jump to website speed</a></p>',
);

console.log('\nAll heading normalize tests passed.');
