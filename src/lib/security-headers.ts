/**
 * Security response headers for Astro middleware (Vercel + Node SSR).
 * Keep values in sync with vercel.json and server.js.
 */

export const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
	['Strict-Transport-Security', 'max-age=31536000; includeSubDomains'],
	[
		'Content-Security-Policy',
		/* Keep aligned with cPanel Passenger CSP (live app.js / server.js). */
		[
			"default-src 'self'",
			"script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://www.clarity.ms https://scripts.clarity.ms https://static.cloudflareinsights.com https://embed.tawk.to https://*.tawk.to https://cdn.jsdelivr.net",
			"style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.tawk.to https://cdn.jsdelivr.net",
			"font-src 'self' https://fonts.gstatic.com https://*.tawk.to data:",
			'img-src \'self\' data: https: https://*.tawk.to https://tawk.link https://s3.amazonaws.com https://cdn.jsdelivr.net',
			"connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://*.clarity.ms https://www.clarity.ms https://cloudflareinsights.com https://*.tawk.to wss://*.tawk.to https://cdn.jsdelivr.net",
			"media-src 'self'",
			"frame-src 'self' https://www.googletagmanager.com https://*.tawk.to",
			"object-src 'none'",
			"base-uri 'self'",
			"form-action 'self' https://*.tawk.to",
			"frame-ancestors 'self'",
		].join('; '),
	],
	['X-Frame-Options', 'SAMEORIGIN'],
	['X-Content-Type-Options', 'nosniff'],
	['Referrer-Policy', 'strict-origin-when-cross-origin'],
	[
		'Permissions-Policy',
		'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
	],
] as const;

export function applySecurityHeaders(headers: Headers): void {
	for (const [key, value] of SECURITY_HEADERS) {
		headers.set(key, value);
	}
}
