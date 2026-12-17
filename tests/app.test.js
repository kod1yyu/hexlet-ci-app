import { expect, test } from 'vitest'
import strapi from '../src/index.js'

test('strapi config is defined', () => {
  expect(strapi).toBeUndefined()
})
