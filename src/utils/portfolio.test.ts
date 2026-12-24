import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/studioData';
import {
  filterProjectsByCategory,
  findProjectById,
  formatProjectCountLabel,
  validateInquiry,
} from './portfolio';

test('filterProjectsByCategory returns all projects for All', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjectsByCategory filters accurately by category', () => {
  const cultural = filterProjectsByCategory(PROJECTS, 'Cultural');
  assert.equal(cultural.length, 2);
  assert.ok(cultural.every((item) => item.category === 'Cultural'));

  const residential = filterProjectsByCategory(PROJECTS, 'Residential');
  assert.equal(residential.length, 1);
  assert.equal(residential[0].id, 'cascade-ridge-residence');

  const objects = filterProjectsByCategory(PROJECTS, 'Objects');
  assert.equal(objects.length, 1);
  assert.equal(objects[0].id, 'no-04-ash-chair');
});

test('formatProjectCountLabel handles singular and plural counts', () => {
  assert.equal(formatProjectCountLabel(0), '0 Projects');
  assert.equal(formatProjectCountLabel(1), '1 Project');
  assert.equal(formatProjectCountLabel(4), '4 Projects');
});

test('findProjectById returns matching project or null', () => {
  assert.equal(findProjectById(PROJECTS, 'mercer-island-pavilion')?.title, 'Mercer Island Pavilion');
  assert.equal(findProjectById(PROJECTS, 'missing-id'), null);
  assert.equal(findProjectById(PROJECTS, null), null);
});

test('validateInquiry flags empty and malformed fields', () => {
  const emptyResult = validateInquiry({
    name: '',
    email: 'not-an-email',
    projectType: '',
    budget: '',
    message: 'Too short',
  });

  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.projectType);
  assert.ok(emptyResult.errors.budget);
  assert.ok(emptyResult.errors.message);
});

test('validateInquiry accepts complete valid submission', () => {
  const validResult = validateInquiry({
    name: 'Hannah Lindholm',
    email: 'hannah@mercerarts.org',
    projectType: 'Cultural',
    budget: '$1.2M – $3M',
    message: 'Planning a timber annex renovation on a sloped waterfront parcel in autumn 2027.',
  });

  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});
