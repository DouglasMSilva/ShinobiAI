import React, { useState } from 'react';

import { FaEye, FaEyeSlash } from 'react-icons/fa';
import styles from './Login.module.css'
import imageValue from './assets/Jiraiya_intro.png';
import shuriken from './assets/shuriken.png';

interface IShinobi {
    id?: number;
    name: string;
    email: string;
    password: string;
    birth_date: string;
    village: string;
    main_element: string;
    level?: string;
    created_at?: Date;
    updated_at?: Date;
}

export default function Login() {
  
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [, setUser] = useState<IShinobi | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  
  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:3000/api/shinobis/signin`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password})
      });

      const result = await response.json();

      if (!response.ok) {
        alert("Não foi possível conectar.");
        return;
      }

      // Extrai o shinobi de dentro de 'result.data'
      const shinobiData: IShinobi = result.data;

      setUser(shinobiData);

      localStorage.setItem("@user", JSON.stringify(shinobiData));

      alert(`Bem-vindo, ${shinobiData.name}!`);


    } catch (error) {
      console.log(error);
    }
  }


  return (
      <form onSubmit={handleSignIn} className={styles.form}>
        <img className={styles.star} src={`${shuriken}`} alt='kunai'/>
        <h2>Log In</h2>
        <div className={styles.subForm}>
        <img className={styles.loginImg} src={`${imageValue}`} alt='jiraiya' />
        <div className={styles.inputField}>
          <input type='email' placeholder='E-mail' value={email} onChange={(e) => setEmail(e.target.value)} />
          <div className={styles.passField}>
                <input type={showPassword ? 'text' : 'password'} placeholder='Senha' value={password} onChange={(e) => setPassword(e.target.value)}/>
            <span onClick={() => setShowPassword(!showPassword)}>{showPassword ? <FaEyeSlash /> : <FaEye />}</span>
          </div>
          <button type='submit' className={styles.btnLogin}>Entrar</button>
        </div>
        </div>
      </form>
  )
}
