import test from "node:test";
import assert from "node:assert/strict";
import { CONTRIBUTION_TYPES, MAX_ISSUE_URL, prepareContribution, initialContribution, resolveConcept, conceptInputValue } from "../web/contribute.mjs";
const records=[
  {id:"law-035",slug:"brooks-law",name:"Brooks's Law"},
  {id:"law-036",slug:"ringelmann-effect",name:"Ringelmann Effect"},
  {id:"law-x",slug:"ambiguous-x",name:"Same Name"},
  {id:"law-y",slug:"ambiguous-y",name:"Same Name"},
];
const base={type:"correction",concept:"Brooks's Law",proposal:"Clarify that the effect depends on training and coordination.",source:"Brooks, The Mythical Man-Month (1975)"};
test("context links choose a valid contribution type and existing concept without trusting unknown parameters",()=>{
  assert.equal(initialContribution(records,new URLSearchParams("law=brooks-law")).type,"correction");
  assert.equal(initialContribution(records,new URLSearchParams("law=brooks-law&type=source")).concept,"Brooks's Law");
  assert.equal(initialContribution(records,new URLSearchParams("law=unknown&type=constructor")).type,"new");
  assert.equal(initialContribution(records,new URLSearchParams("law=ambiguous-y")).concept,"ambiguous-y");
});
test("all nine contribution types prepare an editorial GitHub draft",()=>{
  for(const type of Object.keys(CONTRIBUTION_TYPES)){
    const r=prepareContribution({...base,type,name:"A proposed idea",target:"Ringelmann Effect",relation:"analogous_to"},records);
    assert.deepEqual(r.errors,{},type);
    const u=new URL(r.url);assert.equal(u.origin,"https://github.com");assert.equal(u.pathname,"/hallojoe/laws/issues/new");
    assert.equal(u.searchParams.get("title"),r.title);
    assert.equal(u.searchParams.get("body"),r.body);
    assert.ok(r.body.includes("not a verified or approved catalog change"));
    assert.equal(u.searchParams.has("labels"),false);
  }
});
test("existing concepts use immutable IDs; ambiguous and unknown names are not silently resolved",()=>{
  assert.equal(resolveConcept(records,"law-035").slug,"brooks-law");
  assert.equal(resolveConcept(records,"brooks-law").id,"law-035");
  assert.equal(resolveConcept(records,"Brooks’s Law").id,"law-035");
  assert.equal(resolveConcept(records,"Same Name"),null);
  assert.equal(conceptInputValue(records,records[3]),"ambiguous-y");
  assert.ok(prepareContribution({...base,concept:"Nonexistent"},records).errors.concept);
  const x=prepareContribution(base,records);assert.match(x.body,/law-035; slug: brooks-law/);
});
test("relationships require distinct concepts and a recognized direction/type",()=>{
  assert.ok(prepareContribution({...base,type:"relationship",target:"law-035",relation:"related_to"},records).errors.target);
  assert.ok(prepareContribution({...base,type:"relationship",target:"law-036",relation:"constructor"},records).errors.relation);
  const x=prepareContribution({...base,type:"relationship",target:"law-036",relation:"causes"},records);
  assert.ok(x.body.includes("Ringelmann Effect (law-036"));
  assert.ok(x.body.includes("Causes (`causes`)"));
});
test("proposals, new names and source citations are required only where appropriate",()=>{
  assert.ok(prepareContribution({...base,proposal:" "},records).errors.proposal);
  assert.ok(prepareContribution({...base,type:"new",name:""},records).errors.name);
  assert.ok(prepareContribution({...base,type:"source",source:" "},records).errors.source);
  assert.ok(prepareContribution({...base,type:"collection",name:""},records).errors.name);
  assert.ok(prepareContribution({...base,type:"constructor"},records).errors.type);
  assert.match(prepareContribution({...base,source:""},records).body,/Not supplied/);
});
test("user text is encoded as data and very long URLs have a copy/paste handoff",()=>{
  const text="Use #symbols & ?= and \u00f8; <script>alert(1)</script>";
  const r=prepareContribution({...base,proposal:text},records);
  assert.ok(new URL(r.url).searchParams.get("body").includes(text));
  assert.equal(r.manual,false);
  const long=prepareContribution({...base,proposal:"界".repeat(2000),source:"ø".repeat(500)},records);
  assert.equal(long.manual,true);assert.ok(long.url.length<MAX_ISSUE_URL);
  assert.equal(new URL(long.url).searchParams.has("body"),false);
  assert.ok(long.body.includes("界".repeat(2000)));
});
