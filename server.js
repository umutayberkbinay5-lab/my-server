// Umbu Heads Soccer — kendi PeerJS sinyal sunucun (ücretsiz barındırmada çalışır)
const { PeerServer } = require('peer');

const port = Number(process.env.PORT) || 9000;

PeerServer({
  port,
  path: '/',            // istemci tarafında path varsayılan '/' olarak kalır
  proxied: true,        // Render / Railway / Fly gibi proxy arkasında şart
  allow_discovery: false,
  concurrent_limit: 500,
  alive_timeout: 60000
});

console.log('Umbu PeerServer calisiyor, port:', port);
