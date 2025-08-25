import { useEffect, useState } from "react";
import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

const MercadoPagoButton = ({ amount, description, appointmentDate, onBeforePay }) => {
  const mercadoPagoKey = import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;
  const [preferenceId, setPreferenceId] = useState(null);

  useEffect(() => {
    if(!mercadoPagoKey) return;
    initMercadoPago(mercadoPagoKey);
    console.log("Appointment Date:", appointmentDate);

    const createPreference = async () => {

      try {
        const res = await fetch(`${apiUrl}/api/Payment/CreatePreference`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ amount, description, appointmentDate }),
        });

        const data = await res.json();
        console.log("Respuesta de CreatePreference:", data);

        if (data.preferenceId) {
          setPreferenceId(data.preferenceId);
        } else {
          alert("No se pudo iniciar el pago. Error: " + data.mensaje);
        }
      } catch (error) {
        console.error("Error al crear preferencia:", error);
        alert(
          "Error al iniciar el proceso de pago. Inténtalo de nuevo más tarde."
        );
      }
    };

    createPreference();
  }, [amount, description, mercadoPagoKey]);

  const handleWalletSubmit = async () => {
    if (onBeforePay) {
      const confirmacionOK = await onBeforePay();
      if (confirmacionOK === false) {
        throw new Error("Reserva no confirmada");
      }
    }
  }

  return (
    <div style={{ alignContent: "center", width: "300px" }}>
      {preferenceId ? (
        <Wallet
          initialization={{
            preferenceId: preferenceId,
          }}
          onSubmit={handleWalletSubmit}
        />
      ) : (
        <p>Cargando botón de pago...</p>
      )}
    </div>
  );
};

export default MercadoPagoButton;
