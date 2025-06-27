import { createContext, useContext, useState } from 'react';

const ReservaContext = createContext();

export const useReserva = () => useContext(ReservaContext);

export const ReservaProvider = ({ children }) => {
  const [servicios, setServicios] = useState([]);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [sucursalSeleccionada, setSucursalSeleccionada] = useState(null);
  const [colaboradorSeleccionado, setColaboradorSeleccionado] = useState(null); 

  return (
    <ReservaContext.Provider
      value={{
        servicios,
        setServicios,
        servicioSeleccionado,
        setServicioSeleccionado,
        sucursalSeleccionada,
        setSucursalSeleccionada,
        colaboradorSeleccionado,               
        setColaboradorSeleccionado            
      }}
    >
      {children}
    </ReservaContext.Provider>
  );
};
