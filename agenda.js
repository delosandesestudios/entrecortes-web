(function () {
  const reservedDates = ['2026-11-29', '2026-12-04', '2026-12-05', '2026-12-19'];
  const calendar = new Intl.DateTimeFormat('en', {
    timeZone: 'America/Caracas', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const dateLabel = new Intl.DateTimeFormat('es-VE', {
    timeZone: 'UTC', day: 'numeric', month: 'long'
  });
  const dateList = new Intl.ListFormat('es-VE', {type: 'conjunction'});
  const availability = 'Escríbenos para confirmar disponibilidad.';
  const quoteDates = [
    {field: 'q-date', links: ['q-wa']},
    {field: 'date', links: ['wa', 'wa2', 'wa3']}
  ];

  function today() {
    const parts = calendar.formatToParts(new Date());
    return ['year', 'month', 'day']
      .map(type => parts.find(part => part.type === type).value)
      .join('-');
  }

  function label(date) {
    return dateLabel.format(new Date(date + 'T00:00:00Z'));
  }

  function refresh() {
    const minimum = today();
    const upcoming = reservedDates.filter(date => date >= minimum);
    const hint = document.getElementById('booking-hint');
    const agenda = document.getElementById('reserved-dates');

    if (hint) {
      hint.textContent = upcoming.length
        ? 'Fechas reservadas: ' + dateList.format(upcoming.map(label)) + '. ' + availability
        : availability;
    }

    if (agenda) {
      document.getElementById('agenda-note').textContent = upcoming.length
        ? 'Estas fechas ya tienen evento. ' + availability
        : 'Por ahora no hay fechas reservadas publicadas. ' + availability;
      agenda.textContent = '';
      upcoming.forEach(date => {
        const item = document.createElement('li');
        const day = document.createElement('b');
        const status = document.createElement('span');
        day.textContent = label(date);
        status.textContent = 'Reservada';
        item.append(day, status);
        agenda.append(item);
      });
    }

    quoteDates.forEach(({field}) => {
      const input = document.getElementById(field);
      if (input) input.min = minimum;
    });
  }

  quoteDates.forEach(({field, links}) => {
    const input = document.getElementById(field);
    if (!input) return;

    function validate(event) {
      input.min = today();
      if (input.validity.valid) return;
      event.preventDefault();
      input.reportValidity();
    }

    links.forEach(id => {
      const link = document.getElementById(id);
      link.addEventListener('click', validate);
      link.addEventListener('auxclick', validate);
    });
  });

  refresh();
  window.addEventListener('pageshow', refresh);
  window.addEventListener('focus', refresh);
})();
