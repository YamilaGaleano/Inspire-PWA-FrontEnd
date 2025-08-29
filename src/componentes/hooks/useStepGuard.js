import { useReserva } from '../../context/ReservaContext';

export function useStepGuard(required) {
  const { servicioSeleccionado, colaboradorSeleccionado, slotSeleccionado } = useReserva();

  const svc  = servicioSeleccionado ?? JSON.parse(localStorage.getItem('servicioSeleccionado') || 'null');
  const col  = colaboradorSeleccionado ?? JSON.parse(localStorage.getItem('colaboradorSeleccionado') || 'null');
  const slot = slotSeleccionado ?? JSON.parse(localStorage.getItem('slotSeleccionado') || 'null');

  const hasSvc  = !!svc;
  const hasCol  = !!col;
  const hasSlot = Array.isArray(slot) ? slot.length > 0 : !!slot; // 👈 clave

  const allowed =
    required === 'equipo'     ? hasSvc :
    required === 'horario'    ? hasSvc && hasCol :
    required === 'confirmar'  ? hasSvc && hasCol && hasSlot :
    true;

  return { allowed };
}
