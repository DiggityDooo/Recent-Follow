import { describe, it, expect } from 'vitest';
import { cn, formatCount } from '../cn';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('filters out falsy values', () => {
    expect(cn('a', false && 'b', 'c')).toBe('a c');
  });

  it('handles undefined and null', () => {
    expect(cn('a', undefined, null, 'b')).toBe('a b');
  });

  it('returns empty string with no args', () => {
    expect(cn()).toBe('');
  });

  it('handles arrays', () => {
    expect(cn(['a', 'b'], 'c')).toBe('a b c');
  });

  it('handles objects', () => {
    expect(cn({ a: true, b: false, c: true })).toBe('a c');
  });
});

describe('formatCount', () => {
  it('formats numbers below 1000 as-is', () => {
    expect(formatCount(0)).toBe('0');
    expect(formatCount(1)).toBe('1');
    expect(formatCount(999)).toBe('999');
  });

  it('formats thousands with K suffix', () => {
    expect(formatCount(1000)).toBe('1K');
    expect(formatCount(1500)).toBe('1.5K');
    expect(formatCount(9999)).toBe('10K');
    expect(formatCount(999_999)).toBe('1000K');
  });

  it('formats millions with M suffix', () => {
    expect(formatCount(1_000_000)).toBe('1M');
    expect(formatCount(1_500_000)).toBe('1.5M');
    expect(formatCount(10_000_000)).toBe('10M');
  });

  it('removes trailing .0 in K range', () => {
    expect(formatCount(2000)).toBe('2K');
    expect(formatCount(50_000)).toBe('50K');
  });

  it('removes trailing .0 in M range', () => {
    expect(formatCount(3_000_000)).toBe('3M');
  });
});
