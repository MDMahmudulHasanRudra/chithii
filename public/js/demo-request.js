// /contact: writes the demo request email from the choices on the page. Nothing is sent from here: the button opens
// the visitor's own email app with the message written, and "Copy" is for people without one.
(function () {
  var box = document.querySelector('[data-demo]');
  if (!box) return;
  var send = box.querySelector('[data-demo-send]');
  var copy = box.querySelector('[data-demo-copy]');
  var said = box.querySelector('[data-demo-said]');
  var to = box.getAttribute('data-to');

  function picked(name) {
    return Array.prototype.map.call(box.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; }).join(', ');
  }
  function text(name) { return box.querySelector('[name="' + name + '"]').value.trim(); }
  function message() {
    var lines = ['Hello Chithii team,', '', 'I would like a demo.', ''];
    [['Business', text('business')], ['Channels', picked('channel')], ['People answering customers', picked('team')], ['Most interested in', picked('need')]].forEach(function (l) {
      if (l[1]) lines.push(l[0] + ': ' + l[1]);
    });
    if (text('note')) lines.push('', text('note'));
    lines.push('', text('name') || '');
    return lines.join('\n').trim();
  }
  function update() {
    var business = text('business');
    send.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Demo request' + (business ? ': ' + business : '')) + '&body=' + encodeURIComponent(message().replace(/\n/g, '\r\n'));
    said.textContent = '';
  }
  box.addEventListener('input', update);
  copy.hidden = !navigator.clipboard;
  copy.addEventListener('click', function () {
    navigator.clipboard.writeText(message()).then(
      function () { said.textContent = 'Copied. Paste it into an email to ' + to + '.'; },
      function () { said.textContent = 'Copying did not work here. Please write to ' + to + '.'; },
    );
  });
  update();
})();
