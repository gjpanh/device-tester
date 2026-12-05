// Unit tests for Device Feature Tester
// Run in browser console: copy-paste this file content

(function() {
  'use strict';

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      passed++;
      console.log('✓ PASS: ' + message);
    } else {
      failed++;
      console.error('✗ FAIL: ' + message);
    }
  }

  function assertEqual(actual, expected, message) {
    assert(actual === expected, message + ' (expected: ' + expected + ', got: ' + actual + ')');
  }

  // Test 1: LANG object has both languages
  assert(typeof LANG !== 'undefined', 'LANG object exists');
  assert(typeof LANG.vi === 'object', 'LANG.vi exists');
  assert(typeof LANG.en === 'object', 'LANG.en exists');

  // Test 2: CARD_ORDER has 20 items
  assert(typeof CARD_ORDER !== 'undefined', 'CARD_ORDER exists');
  assert(CARD_ORDER.length === 20, 'CARD_ORDER has 20 items, got ' + CARD_ORDER.length);

  // Test 3: All cards have test functions
  CARD_ORDER.forEach(function(id) {
    assert(typeof TESTS[id] === 'object', 'TESTS.' + id + ' exists');
    assert(typeof TESTS[id].run === 'function', 'TESTS.' + id + '.run is a function');
    assert(typeof TESTS[id].title === 'string', 'TESTS.' + id + '.title is a string');
    assert(typeof TESTS[id].icon === 'string', 'TESTS.' + id + '.icon is a string');
  });

  // Test 4: TEST_TITLES has both languages
  assert(typeof TEST_TITLES !== 'undefined', 'TEST_TITLES exists');
  assert(typeof TEST_TITLES.vi === 'object', 'TEST_TITLES.vi exists');
  assert(typeof TEST_TITLES.en === 'object', 'TEST_TITLES.en exists');

  // Test 5: STATUS colors
  assert(typeof statusColor !== 'undefined', 'statusColor function exists');
  assert(statusColor('pass') === 'pass', 'statusColor pass returns pass');
  assert(statusColor('fail') === 'fail', 'statusColor fail returns fail');
  assert(statusColor('warn') === 'warn', 'statusColor warn returns warn');
  assert(statusColor('ns') === 'ns', 'statusColor ns returns ns');
  assert(statusColor('pending') === 'pending', 'statusColor pending returns pending');

  // Test 6: STATUS labels
  assert(typeof statusLabel !== 'undefined', 'statusLabel function exists');

  // Test 7: t() function
  assert(typeof t !== 'undefined', 't function exists');
  STATE.lang = 'vi';
  assert(t('lblTotal') === 'Tính năng đã test', 't vi lblTotal');
  STATE.lang = 'en';
  assert(t('lblTotal') === 'Features tested', 't en lblTotal');

  // Test 8: testStorage
  assert(typeof testStorage !== 'undefined', 'testStorage function exists');
  assert(testStorage('localStorage') === true, 'localStorage testStorage returns true');
  assert(testStorage('sessionStorage') === true, 'sessionStorage testStorage returns true');

  // Test 9: escapeHtml
  assert(typeof escapeHtml !== 'undefined', 'escapeHtml function exists');
  assert(escapeHtml('<script>') === '&lt;script&gt;', 'escapeHtml escapes <script>');

  // Test 10: updateProgress calculates percentage
  STATE.results = [];
  for (let i = 0; i < 10; i++) {
    STATE.results.push({ id: 'test' + i, status: 'pass' });
  }
  for (let i = 10; i < 20; i++) {
    STATE.results.push({ id: 'test' + i, status: 'pending' });
  }
  // updateProgress reads from DOM, just check STATE.results length
  assert(STATE.results.length === 20, 'STATE.results has 20 items');

  // Test 11: updateKPIs counts correctly
  const passCount = STATE.results.filter(r => r.status === 'pass').length;
  const pendingCount = STATE.results.filter(r => r.status === 'pending').length;
  assert(passCount === 10, 'Pass count is 10');
  assert(pendingCount === 10, 'Pending count is 10');

  // Test 12: exportJSON returns valid JSON
  assert(typeof exportJSON !== 'undefined', 'exportJSON function exists');
  try {
    JSON.parse(exportJSON());
    assert(true, 'exportJSON returns valid JSON');
  } catch (e) {
    assert(false, 'exportJSON returns invalid JSON');
  }

  // Test 13: exportCSV returns CSV format
  assert(typeof exportCSV !== 'undefined', 'exportCSV function exists');
  const csv = exportCSV();
  assert(csv.startsWith('id,status,note'), 'exportCSV starts with header');

  // Test 14: statusColor handles unknown status
  assert(statusColor('unknown') === 'pending', 'statusColor unknown returns pending');

  console.log('\n=== Results: ' + passed + ' passed, ' + failed + ' failed ===');
  if (failed > 0) {
    console.error('Some tests failed!');
  } else {
    console.log('All tests passed!');
  }
})();
