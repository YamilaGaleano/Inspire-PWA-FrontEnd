export function getRole() {
  return (sessionStorage.getItem("rol") || "").toLowerCase();
}
