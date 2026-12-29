import { describe, it, expect } from 'vitest'
import { workboxOptions } from './serviceWorker.js'

const ignored = param => workboxOptions('/pond/').ignoreURLParametersMatching.some(re => re.test(param))

describe('workboxOptions', () => {
  it('matches config.js?v=… and icons.js?v=… to their precached copies, so they load offline', () => {
    expect(ignored('v')).toBe(true)
  })

  it('keeps Workbox’s default tracking-parameter rules', () => {
    expect(ignored('utm_source')).toBe(true)
    expect(ignored('fbclid')).toBe(true)
  })

  it('does not ignore unrelated parameters', () => {
    expect(ignored('version')).toBe(false)
    expect(ignored('q')).toBe(false)
  })

  it('falls back to the app shell under the deploy base', () => {
    expect(workboxOptions('/pond/').navigateFallback).toBe('/pond/index.html')
  })

  it('activates updated start pages while a tab from the previous release stays open', () => {
    const { clientsClaim, skipWaiting } = workboxOptions('/pond/')
    expect(skipWaiting).toBe(true)
    expect(clientsClaim).toBe(true)
  })

  it('leaves the standalone copy to Pages even after visiting the homepage', () => {
    const { navigateFallbackDenylist } = workboxOptions('/pond/')
    const excluded = path => navigateFallbackDenylist.some(re => re.test(path))
    expect(excluded('/pond/halo')).toBe(true)
    expect(excluded('/pond/halo/')).toBe(true)
    expect(excluded('/pond/halo/index.html?edition=halo')).toBe(true)
    expect(excluded('/pond/')).toBe(false)
    expect(excluded('/pond/halogen')).toBe(false)
  })
})
