import { describe, expect, test } from 'vitest'
import { formatDate, formatMonthYear, readingTime, tagSlug } from '../src/lib/text'

describe('tagSlug', () => {
	test('lowercases and hyphenates', () => {
		expect(tagSlug('TypeScript')).toBe('typescript')
		expect(tagSlug('Open Source')).toBe('open-source')
	})

	test('strips diacritics', () => {
		expect(tagSlug('Données')).toBe('donnees')
		expect(tagSlug('Écriture inclusive')).toBe('ecriture-inclusive')
	})

	test('removes surrounding separators', () => {
		expect(tagSlug('  — API —  ')).toBe('api')
		expect(tagSlug('C++ & Rust')).toBe('c-rust')
	})

	test('returns an empty string when nothing remains', () => {
		expect(tagSlug('!!!')).toBe('')
	})
})

describe('readingTime', () => {
	test('never returns less than one minute', () => {
		expect(readingTime(undefined)).toBe(1)
		expect(readingTime('')).toBe(1)
		expect(readingTime('trois mots ici')).toBe(1)
	})

	test('rounds to the nearest minute at 200 words per minute', () => {
		const words = (count: number) => Array.from({ length: count }, () => 'mot').join(' ')
		expect(readingTime(words(400))).toBe(2)
		expect(readingTime(words(900))).toBe(5)
	})
})

describe('formatDate', () => {
	test('formats in French', () => {
		expect(formatDate(new Date('2026-02-09T12:00:00Z'), { timeZone: 'UTC' })).toBe('9 février 2026')
	})

	test('accepts overrides', () => {
		expect(
			formatDate(new Date('2026-02-09T12:00:00Z'), {
				day: '2-digit',
				month: 'short',
				year: 'numeric',
				timeZone: 'UTC'
			})
		).toBe('09 févr. 2026')
	})
})

describe('formatMonthYear', () => {
	test('formats month and year', () => {
		expect(formatMonthYear(new Date('2025-11-20T12:00:00Z'))).toMatch(/^novembre 2025$/)
	})
})
