import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import es from 'date-fns/locale/es';

// const locales = {
//   'es': es,
// };

// const localizer = dateFnsLocalizer({
//   format,
//   parse,
//   startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
//   getDay,
//   locales,
// });

// const events = [
//   {
//     title: 'Turno Juan Pérez',
//     start: new Date(),
//     end: new Date(new Date().getTime() + 60 * 60 * 1000),
//   },
// ];

const TurnosCalendar = () => (
  // <Calendar
  //   localizer={localizer}
  //   events={events}
  //   startAccessor="start"
  //   endAccessor="end"
  //   style={{ height: 500 }}
  // />
  <div><h1>hola</h1></div>
);

export default TurnosCalendar;
