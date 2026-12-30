import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import { deliverContact, smtpOptions } from '../server/services/deliverContact.js';

test('SMTP secure option derives from port 465 and can be overridden', () => {
  assert.equal(smtpOptions({ SMTP_HOST: 'smtp.gmail.com', SMTP_PORT: '465' }).secure, true);
  assert.equal(smtpOptions({ SMTP_HOST: 'smtp.gmail.com', SMTP_PORT: '587' }).secure, false);
  assert.equal(smtpOptions({ SMTP_PORT: '587', SMTP_SECURE: 'true' }).secure, true);
  assert.equal(smtpOptions({ SMTP_PORT: '465', SMTP_SECURE: 'false' }).secure, false);
  assert.deepEqual(
    smtpOptions({ SMTP_HOST: 'smtp.gmail.com', SMTP_PORT: '465', SMTP_USER: 'a@gmail.com', SMTP_PASS: 'secret' }).auth,
    { user: 'a@gmail.com', pass: 'secret' }
  );
});

function startSmtpServer() {
  return new Promise((resolve) => {
    const messages = [];
    const server = net.createServer((socket) => {
      let buffer = '';
      let inData = false;
      let current = '';
      socket.write('220 test.local ESMTP\r\n');
      socket.on('data', (chunk) => {
        buffer += chunk.toString();
        for (;;) {
          const end = buffer.indexOf('\r\n');
          if (end === -1) break;
          const line = buffer.slice(0, end);
          buffer = buffer.slice(end + 2);
          if (inData) {
            if (line === '.') {
              inData = false;
              messages.push(current);
              socket.write('250 OK\r\n');
            } else {
              current += `${line}\n`;
            }
            continue;
          }
          const cmd = line.slice(0, 4).toUpperCase();
          if (cmd === 'EHLO' || cmd === 'HELO') {
            socket.write('250-test.local\r\n250 AUTH PLAIN LOGIN\r\n');
          } else if (cmd === 'AUTH') {
            socket.write('235 OK\r\n');
          } else if (cmd === 'DATA') {
            inData = true;
            current = '';
            socket.write('354 End data with <CR><LF>.<CR><LF>\r\n');
          } else if (cmd === 'QUIT') {
            socket.write('221 Bye\r\n');
            socket.end();
          } else {
            socket.write('250 OK\r\n');
          }
        }
      });
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, messages, port: server.address().port }));
  });
}

test('deliverContact sends an email through the configured SMTP server', async () => {
  const { server, messages, port } = await startSmtpServer();
  try {
    const result = await deliverContact(
      {
        name: 'Test Visitor',
        email: 'visitor@example.com',
        interest: 'volunteer',
        message: 'I would like to volunteer with FutureMend Initiative.',
      },
      {
        SMTP_HOST: '127.0.0.1',
        SMTP_PORT: String(port),
        SMTP_SECURE: 'false',
        SMTP_USER: 'sender@example.com',
        SMTP_PASS: 'app-password',
        SMTP_FROM: 'sender@example.com',
        CONTACT_EMAIL: 'owner@example.com',
      }
    );
    assert.deepEqual(result, { deliveryMode: 'smtp' });
    assert.equal(messages.length, 1);
    assert.match(messages[0], /To: owner@example\.com/);
    assert.match(messages[0], /Reply-To:.*visitor@example\.com/);
    assert.match(messages[0], /\[FutureMend\] volunteer enquiry from Test Visitor/);
    assert.match(messages[0], /I would like to volunteer with FutureMend Initiative\./);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
