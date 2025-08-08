import { useEffect, useState } from "react";
import { initMercadoPago, Wallet } from "@mercadopago/sdk-react";

const MercadoPagoButton = ({ amount, description }) => {
  const mercadoPagoKey = import.meta.env.VITE_MERCADO_PAGO_PUBLIC_KEY;
  const apiUrl = import.meta.env.VITE_API_URL;
  const [preferenceId, setPreferenceId] = useState(null);

  useEffect(() => {
    initMercadoPago(mercadoPagoKey);
    const createPreference = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/Payment/CreatePreference`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          //body: JSON.stringify({ amount, description }),
          body: JSON.stringify({ amount: 100, description: 'test' }),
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
  }, [amount, description]);

  return (
    <div style={{ alignContent: "center", width: "300px" }}>
      {preferenceId ? (
        <Wallet
          initialization={{
            preferenceId: preferenceId,
          }}
        />
      ) : (
        <p>Cargando botón de pago...</p>
      )}
    </div>
  );
};

export default MercadoPagoButton;
