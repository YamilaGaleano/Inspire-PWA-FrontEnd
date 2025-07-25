import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import { MdSettingsSuggest } from "react-icons/md";

const ReviewForm = () => {
  const { appointmentId } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialRating = queryParams.get("rating") || 0;
  const [rating, setRating] = useState(initialRating);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (rating < 1 || rating > 5) {
      toast.error("La calificación debe estar entre 1 y 5.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${apiUrl}/api/Review/Create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appointmentId: appointmentId,
          rating,
          comment,
        }),
      });
      console.log("Response:", response);
      if (!response.ok) {
        let message = `Error ${response.mensaje}`;
        try {
          const contentType = res.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await res.json();
            message =
              data.message ||
              data.error ||
              data.title || // ProblemDetails
              JSON.stringify(data);
          } else {
            const text = await res.text();
            if (text) message = text;
          }
        } catch {
        }

        throw new Error(message);
      }
      toast.success("¡Gracias por tu reseña!");
    } catch (err) {
      toast.error(err.mensaje || "Ocurrió un error al enviar la reseña.");
    } finally {
      setSubmitting(false);
      setRating(0);
      setComment("");
    }
  };

  return (
    <div className="review-container">
      <h2>Dejanos tu reseña</h2>
      <form onSubmit={handleSubmit} className="review-form">
        <div className="star-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={star <= (hover || rating) ? "star selected" : "star"}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </span>
          ))}
        </div>

        <div>
          <textarea
            className="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder="¿Qué te pareció el servicio?"
          />
        </div>

        <button type="submit" className="review-btn" disabled={submitting}>
          Enviar reseña
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
