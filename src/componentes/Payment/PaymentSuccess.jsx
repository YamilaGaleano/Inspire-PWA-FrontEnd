import { use, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const PaymentSuccess = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [searchParams] = useSearchParams();

  // Configurar back_url para que contenga el appointmentId
  const appointmentId = searchParams.get("appointmentId");

//   useEffect(() => {
//     const markAsPaid = async () => {
//         if(!appointmentId) {
//           console.error("No se proporcionó appointmentId en los parámetros de búsqueda");
//           return;
//         }

//         try {
//             //definir endpoint
//           const response = await fetch(`${apiUrl}/api/Payment/${appointmentId}/MarkAsPaid`, {
//             method: "PUT",
//             headers: {
//               "Content-Type": "application/json",
//             },
//           });
      
//           const data = await response.json();
//           console.log("Respuesta de MarkAsPaid:", data);
//           if (!response.ok) {
//             throw new Error(`Error: ${data.mensaje || "Error al marcar como pagado"}`);
//           }
//         } catch (error) {
//           console.error("Error al marcar como pagado:", error);
//         }
//       };

//     markAsPaid();
//   }, [appointmentId, apiUrl]);

  return (
    <div>
      <h1>Pago Exitoso</h1>
      <p>Gracias por su pago. Su transacción ha sido procesada con éxito.</p>
    </div>
  );
};

export default PaymentSuccess;
