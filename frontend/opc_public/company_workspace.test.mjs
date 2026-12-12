import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { jobChanges, seenKey, jobAppURL, newDeliveryReceipts, workTransitions } from './company_workspace.js'

test('desktop opens in an ordinary resizable window, not a screen-sized surface', () => {
  const { window } = JSON.parse(readFileSync(new URL('../../lepusa.json', import.meta.url), 'utf8'))
  assert.equal(window.titleBar, 'native')
  assert.equal(window.resizable, true)
  assert.equal(window.width, 1040)
  assert.equal(window.height, 680)
  assert.notEqual(window.fullscreen, true)
  assert.notEqual(window.maximized, true)
})

test('job apps keep exact Book/path and follow the local shell hostname', () => {
  const reference = 'http://127.0.0.1:4201/?activity=wiki&workspace=book-research&path=wiki%2Fproposal.md'
  const url = new URL(jobAppURL(reference, 'http://localhost:4283/?page=workspace&task=T'))
  assert.equal(url.origin, 'http://localhost:4201')
  assert.equal(url.searchParams.get('workspace'), 'book-research')
  assert.equal(url.searchParams.get('path'), 'wiki/proposal.md')
  const devUrl = new URL(jobAppURL('http://127.0.0.1:4199/?activity=wiki&workspace=book-research&path=wiki%2Findex.md', 'http://localhost:4283/?page=workspace'))
  assert.equal(devUrl.origin, 'http://localhost:4199')
  for (const value of ['javascript:alert(1)', 'https://example.com/?workspace=book-a&path=x&activity=wiki', 'http://127.0.0.1:4201/', 'http://user:secret@127.0.0.1:4201/?workspace=book-a&path=x&activity=wiki', 'http://127.0.0.1:8888/?workspace=book-a&path=x&activity=wiki']) assert.equal(jobAppURL(value, 'http://localhost:4283'), '')
})

test('animated transfers require a newly observed exact contribution receipt', () => {
  const next = [{ id: 'A', parent: 'G', receipt: 'R1' }]
  assert.deepEqual(newDeliveryReceipts(new Map(), next), [])
  assert.deepEqual(newDeliveryReceipts(new Map([['A', '']]), next), next)
  assert.deepEqual(newDeliveryReceipts(new Map([['A', 'R1']]), next), [])
  assert.deepEqual(newDeliveryReceipts(new Map([['A', '']]), [{ id: 'A', parent: '', receipt: 'R1' }]), [])
})

test('reduced motion and manual pause retain readable static relationships', () => {
  const css = readFileSync(new URL('./company_workspace.css', import.meta.url), 'utf8')
  const motionCss = readFileSync(new URL('./workspace_motion.css', import.meta.url), 'utf8')
  assert.match(css, /prefers-reduced-motion: reduce/)
  assert.match(css, /data-motion="paused"/)
  assert.match(css, /grid-template-rows: 48px minmax\(0,1fr\) 100px/)
  assert.match(motionCss, /prefers-reduced-motion: reduce/)
  assert.match(motionCss, /data-motion="paused"/)
})

test('only observed assignments, same-command returns and new native bundles transfer', () => {
  const job = {command: 'root', members:new Map([['X',false]]), report:''}
  const returned = {...job, members:new Map([['X',true],['Y',false]])}
  assert.deepEqual(workTransitions(null, job), [])
  assert.deepEqual(workTransitions(job, job), [])
  assert.deepEqual(workTransitions(job, returned), [['returned','X'],['assigned','Y']])
  assert.deepEqual(workTransitions(job, {...job, report:'DELIVERY-other'}), [])
  assert.deepEqual(workTransitions(returned, {...returned, report:'DELIVERY-root'}), [['integrated','root']])
  assert.deepEqual(workTransitions(job, {...job, members:new Map([['C',true]])}), [])
})

test('local change markers distinguish viewing from acceptance, scoped to actor/project/job', () => {
  const previous = {stage:'running', command:'v1', members:[['a',false]], report:'', receipt:''}
  const next = {...previous,members:[['a',true],['b',true]]}
  assert.deepEqual(jobChanges(null, next), [])
  assert.deepEqual(jobChanges(previous, previous), [])
  assert.deepEqual(jobChanges(previous, next), ['1 位专员交回'])
  assert.deepEqual(jobChanges(previous, {...next,command:'v2'}), [])
  assert.deepEqual(jobChanges(previous, {...next,stage:'unknown'}), [])
  const bundle = {...next, report:'DELIVERY-v1'}
  assert.deepEqual(jobChanges(next,bundle), ['新交付版'])
  assert.deepEqual(jobChanges(bundle,bundle), [])
  assert.deepEqual(jobChanges(bundle,{...bundle,receipt:'DELIVERY-v1'}), ['目标已采纳'])
  assert.notEqual(seenKey('a','b:c','d'), seenKey('a:b','c','d'))
  assert.notEqual(seenKey('a','b','c'), seenKey('a','x','c'))
})
