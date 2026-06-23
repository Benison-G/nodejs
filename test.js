const dns = require('dns');

dns.resolveSrv(
  '_mongodb._tcp.namastheben.m4j8fbh.mongodb.net',
  (err, records) => {
    console.log(err);
    console.log(records);
  }
);