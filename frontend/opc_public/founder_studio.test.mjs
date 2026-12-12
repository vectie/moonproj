import test from 'node:test'
import assert from 'node:assert/strict'
import {chooseSource, locateChange} from './founder_studio.js'
import {changeRuns, manuscript, serialize, verified, digest} from './manuscript.js'
import {workTransitions} from './company_workspace.js'

const draft={kind:'source',name:'稿.docx',path:'/v1',sha256:'v1',primary:true}
const proposal={kind:'source',name:'计划.docx',path:'/v2',sha256:'v2'}
const item={name:'稿.docx',report:'DELIVERY-c',sha256:'result',original:'原文',replacement:'修改'}
const spec={execution:'c',sources:[draft,proposal],reports:[{team:true,id:item.report,files:[item]}]}

test('opening a job prefers the last saved source, never a newer team delivery',()=>{
  assert.equal(chooseSource(spec,'/v2/计划.docx'),proposal)
  assert.equal(chooseSource(spec,'/older/计划.docx'),draft)
  assert.equal(chooseSource(spec,'result'),draft)
})

test('a proposal is applicable only to the right source and one unambiguous passage',()=>{
  assert.deepEqual(locateChange(spec,draft,item,['前','原文后']),{index:1,at:0})
  assert.throws(()=>locateChange(spec,draft,item,['原文','原文']),/多处/)
  assert.throws(()=>locateChange(spec,draft,item,['已经修改']),/未找到/)
  assert.throws(()=>locateChange(spec,proposal,item,['原文']),/绑定/)
  assert.throws(()=>locateChange({...spec,execution:'other'},draft,item,['原文']),/绑定/)
  assert.throws(()=>locateChange(spec,draft,{...item,base:'other'},['原文']),/绑定/)
  assert.throws(()=>locateChange(spec,draft,{...item,report:'other'},['原文']),/绑定/)
})

test('plain working documents retain line endings, empty lines and the BOM',async()=>{
  const text='\ufeff稿\r\n# Heading\n\n版本'
  const bytes=new TextEncoder().encode(text)
  const doc=await manuscript('work.md',bytes)
  assert.equal(doc.rows[1].depth,1)
  assert.deepEqual(await serialize(doc,bytes,doc.rows.map(row=>row.text)),bytes)
  const encoded=Buffer.from(bytes).toString('base64')
  await assert.rejects(verified(encoded,'different'),/不匹配/)
  assert.deepEqual(await verified(encoded,await digest(bytes)),bytes)
})

test('an insertion, deletion or rewrite retains unaffected styled Word runs',()=>{
  for (const after of ['前中后','新前中后','前新中后','前中后新','前后','前长词后','']) {
    const runs=Array.from('前中后',textContent=>({textContent,setAttributeNS(){}}))
    changeRuns(runs,'前中后',after)
    assert.equal(runs.map(r=>r.textContent).join(''),after)
  }
})

test('one request for a decision produces one transition, not a polling pulse',()=>{
  const job={command:'c',decision:'confirm',members:new Map()}
  assert.deepEqual(workTransitions(null,job),[])
  assert.deepEqual(workTransitions({...job,decision:''},job),[['decision','c']])
  assert.deepEqual(workTransitions(job,job),[])
})
