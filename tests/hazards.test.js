'use strict';
const test=require('node:test'),assert=require('node:assert');
const {_test:h}=require('../lib/hazards.cjs');
const {_test:m}=require('../lib/country-mix.cjs');
test('pointOf handles Point and Polygon',()=>{assert.deepEqual(h.pointOf({type:'Point',coordinates:[1,2]}),[1,2]);assert.deepEqual(h.pointOf({type:'Polygon',coordinates:[[[3,4],[5,6]]]}),[3,4]);assert.equal(h.pointOf(null),null)});
test('fuel grouping skips non-generation series',()=>{assert.equal(m.group('load'),null);assert.equal(m.group('hydro_pumped_storage_consumption'),null);assert.equal(m.group('fossil_gas'),'gas');assert.equal(m.group('wind_offshore'),'wind');assert.equal(m.group('solar'),'solar')});
