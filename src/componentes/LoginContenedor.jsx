import LoginForm from "./LoginForm.jsx"
import LogoLogin from "./LogoLogin";
import {useNavigate } from "react-router-dom";
import {useState } from "react";

const LoginContenedor = () => {
  const navigate = useNavigate();
  const [errorLogin, setErrorLogin] = useState(false)
  const [errorMsj, setErrorMsj] = useState("")
  const apiUrl = import.meta.env.VITE_API_URL;
  const Login = (datos) => { 
    let data = {email: datos.email, password: datos.password}

fetch(`${apiUrl}/api/Login`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(data)
})
.then(r => r.json()).then(data => {
  console.log("data", data);
  if (data.codigo === 200) {
    console.log("Login exitoso:", data);
    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("user", data.usuario.id);
    sessionStorage.setItem("rol", data.usuario.role);
    navigate("/Admin");

  } else {
    setErrorLogin(true);
    setErrorMsj(data.mensaje)
  }
})
.catch(error => {
  console.error("Error de login:", error.message);
  setErrorLogin(true);
})
}
  return (<>          
    <div className="border p-4 rounded-3  login ">
    <LogoLogin/>
    <LoginForm Login={Login}/>
    {errorLogin && <p >{errorMsj}</p>}
  </div></>

  )
}
export default LoginContenedor