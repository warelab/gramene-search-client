'use strict';

describe('serverUrl', function() {
  var serverUrl = require('../../src/serverUrl');

  beforeEach(function() {
    //noinspection JSUnresolvedVariable
    global = {};
  });

  it('should default to hardcoded default value', function() {
    // given default global state

    // when
    var url = serverUrl();

    // expect
    expect(url).toEqual(serverUrl.HARDCODED_SERVER);
  });

  it('if server prop is defined, use that', function() {
    // given a location
    global.location = { search: '?server=bar' };

    // when
    var url = serverUrl();

    // expect
    expect(url).toEqual('bar');
  });

  it('if default server is defined, use that', function() {
    // given gramene globals
    global.gramene = { defaultServer: 'baz' };

    // when
    var url = serverUrl();

    // expect
    expect(url).toEqual('baz');
  });

  it('if default server and server search parameter are defined, use the latter', function() {
    // given a location and gramene globals
    global.location = { search: '?server=bar' };
    global.gramene = { defaultServer: 'baz' };

    // when
    var url = serverUrl();

    // expect
    expect(url).toEqual('bar');
  });

  it('reads server past a "%" that does not start an escape', function() {
    global.location = { search: '?utm=100%&server=bar' };
    expect(serverUrl()).toEqual('bar');
  });

  it('falls back to the default server when a link is cut inside a %XX escape', function() {
    global.location = { search: '?filters=%7B%22status%2' };
    global.gramene = { defaultServer: 'baz' };
    expect(serverUrl()).toEqual('baz');
  });

  it('reads server after a parameter named hasOwnProperty', function() {
    global.location = { search: '?hasOwnProperty=1&server=bar' };
    expect(serverUrl()).toEqual('bar');
  });

  it('decodes the server parameter', function() {
    global.location = { search: '?server=https%3A%2F%2Fdata.gramene.org%2Fv70%2Fswagger' };
    expect(serverUrl()).toEqual('https://data.gramene.org/v70/swagger');
  });

});
