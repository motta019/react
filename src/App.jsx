import { useState } from 'react'
import './App.css'
import imagem from "./assets/imagem.jpg";


export default function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="container">
      
      <div className="left">
        <img src={imagem} alt="Equipe trabalhando" />
      </div>

      
      <div className="right">
        <div className="login-box">
          <h1 className="logo">Activesoft</h1>
          <h2>Fazer login</h2>

          <label>Instituição</label>
          <input type="text" placeholder="Digite o código da instituição..." />

          <label>Login</label>
          <input type="text" placeholder="Digite seu login..." />

          <label>Senha</label>
          <input type="password" placeholder="Digite sua senha..." />

          <button>ENTRAR</button>

          <div className="links">
            <a href="#">Esqueci meu login ou senha</a>
            <a href="#">Política de Privacidade</a>
            <a href="#">Política para crianças e adolescentes</a>
            <a href="#">FAQ - Privacidade e Proteção de Dados</a>
          </div>
        </div>
      </div>
    </div>
    </>
  );
  }

