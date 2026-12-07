'use strict';

var HARDCODED_SERVER = "https://data.gramene.org/latest/swagger";

// The page address's `server` parameter, or undefined. This runs when the
// bundle loads, so it must not throw. query-string 3, used here before, threw
// on a '%' that does not start an escape (?utm=100%, or a link cut inside one)
// and on a parameter named hasOwnProperty followed by another, and either
// throw left every page that loads this client blank.
function serverInAddress(search) {
  try {
    return new URLSearchParams(search).get('server') || undefined;
  } catch (e) {
    return undefined;
  }
}

function determineServerUrl(){
  var server;

  if(global) {
    if (global.location && global.location.search) {
      server = serverInAddress(global.location.search);

      if (server) {
        return server;
      }
    }

    if(global.gramene && global.gramene.defaultServer) {
      return global.gramene.defaultServer;
    }
  }

  return HARDCODED_SERVER;
}

determineServerUrl.HARDCODED_SERVER = HARDCODED_SERVER;

module.exports = determineServerUrl;