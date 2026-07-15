import React, { useState } from 'react';

import { FaEye, FaEyeSlash } from 'react-icons/fa';

import styles from './SignUp.module.css';

import imageBackground from './assets/golden_scroll.jpg';

// REFORÇO: Interface define o contrato de tipos do seu modelo de dados.
// O uso de '?' indica campos opcionais que o banco gera sozinho (id, timestamps).
interface IShinobi {
    id?: number;
    name: string;
    email: string;
    password: string;
    birth_date: string;
    gender: string;
    village: string;
    main_element: string;
    level?: string;
    created_at?: Date;
    updated_at?: Date;
}


export default function SignUp() {

  // REFORÇO: Estados individuais controlam as entradas do formulário em tempo real (Controlled Components).
  const [name, setName] = useState<string>("");
  const [nameError, setNameError] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [birthDate, setBirthDate] = useState<string>("");
  const [gender, setGender] = useState<string>("");
  const [village, setVillage] = useState<string>("");
  const [mainElement, setMainElement] = useState<string>("");

  const [showPassword, setShowPassword] = useState<boolean>(false);

  // REFORÇO: Uso de desestruturação oculta [, setUser] quando você só precisa da função modificadora nesta tela.
  const [, setUser] = useState<IShinobi | null>(null);


  function nameValidate(value: string): boolean {
    if (value.trim().length < 3) {
      setNameError("Nome deve ter no mínimo 3 caracteres.");
      return false;
    } else {
      setNameError("");
      return true;
    }
  }

  function emailValidate(value: string): boolean {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(value)) {
      setEmailError("Formato de e-mail inválido.");
      return false;
    } else {
      setEmailError("");
      return true;
    }
  }

  function passwordValidate(value: string): boolean {
    if (value.trim().length < 6) {
      setPasswordError("Sua senha deve ter no mínimo 6 caracteres.");
      return false;
    } else {
      setPasswordError("");
      return true;
    }
  }


  async function handleSignUp(e: React.FormEvent) {
    // REFORÇO: Bloqueia o comportamento padrão do HTML de recarregar a página ao enviar o formulário.
    e.preventDefault();

    // GATILHO DE VALIDAÇÕES:
    const isNameValid = nameValidate(name);
    const isEmailValid = emailValidate(email);
    const isPasswordValid = passwordValidate(password);

    if (!isNameValid || !isEmailValid || !isPasswordValid) {
      alert("Por favor, corrija todos os erros no formulário anterior.");
      return;
    }

    try {
      
      const response = await fetch("http://localhost:3000/api/shinobis/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          birth_date: birthDate, // REFORÇO: Mapeamento de camelCase (Front) para snake_case (Back/Banco).
          gender,
          village,
          main_element: mainElement,
          level: "Estudante de Academia"  // NOVO/REFORÇO: Forçando a string esperada pelas validações rígidas do Back.
        })
      });
      // REFORÇO: Converte o fluxo de resposta da API para um objeto JavaScript manipulável.
      const result = await response.json();

      // REFORÇO: Se o status HTTP não for de sucesso (2xx), interrompe a execução e exibe o erro mapeado no Back.
      if (!response.ok) {
        alert("Erro ao tentar cadastrar.");
        return;
      }
      // REFORÇO: Reseta os estados locais, limpando visualmente a tela graças ao vínculo bidirecional (value={estado}).
      setName("");
      setEmail("");
      setPassword("");
      setBirthDate("");
      setGender("");
      setVillage("");
      setMainElement("");


      // NOVO: Desembrulhando o objeto retornado. 'result.data' isola os dados puros do Shinobi gerados no banco.
      const shinobiData: IShinobi = result.data;

      setUser(shinobiData);

      alert("Estudante matriculado na Academia Ninja com sucesso.");


    } catch (error) {
      console.log(error);
    }

  }


  return (
    <div className={styles.modal}>
      <div className={styles.bgForm} style={{ backgroundImage: `url(${imageBackground})`}}>
      <form className={styles.form} onSubmit={handleSignUp}>

        <div>
          <label htmlFor='name'>Nome:</label>
          <input 
          id='name' 
          type='text' 
          value={name} 
          onChange={(e) => {
            setName(e.target.value); 
            nameValidate(e.target.value);
            }}
          />
          {nameError && <span className={styles.errorText}>{nameError}</span>}
        </div>
        <div>
          <label htmlFor='email'>E-mail:</label>
          <input 
          id='email' 
          value={email} 
          onChange={(e) => {
            setEmail(e.target.value);
            emailValidate(e.target.value);
          }}
          />
          {emailError && <span className={styles.errorText}>{emailError}</span>}
        </div>
        <div className={styles.passField}>
          <label htmlFor='password'>Senha:</label>
          <input 
          id='password' 
          type={showPassword ? 'text' : 'password'} value={password} 
          onChange={(e) => {
            setPassword(e.target.value);
            passwordValidate(e.target.value);
          }}
          />
          <span onClick={() => setShowPassword(!showPassword)}>{showPassword ? < FaEyeSlash/> : < FaEye/>}</span>
          {passwordError && <span className={styles.errorText}>{passwordError}</span>}
        </div>

        <div>
          <label htmlFor='birthDate'>Data de Nascimento:</label>
          <input id='birthDate' type='date' value={birthDate} onChange={(e) => setBirthDate(e.target.value)}/>
        </div>

          <div>
          <label htmlFor='gender'>Sexo:</label>
          {/* NOVO/REFORÇO: Para inputs do tipo 'radio' funcionarem perfeitamente, três regras são cruciais:
          1. Eles precisam de valores fixos (value='Masculino') para ditar o que vai ser salvo.
          2. O atributo 'checked' diz ao React qual bolinha deve aparecer marcada com base no estado atual.
          3. ATENÇÃO: Falta adicionar o atributo name="gender" em ambos para agrupá-los, impedindo que os dois fiquem marcados juntos! */}
          {/* NOVO/REFORÇO: O mesmo nome une os dois inputs no mesmo grupo! */}
          <input id='gender' name='gender' type='radio' value='Masculino' checked={gender === 'Masculino'} onChange={(e) => setGender(e.target.value)}/>Masculino
          <input id='gender' name='gender' type='radio' value='Feminino' checked={gender === 'Feminino'} onChange={(e) => setGender(e.target.value)}/>Feminino
        </div>

        <div>
          <label htmlFor='village'>Vila Ninja:</label>
          {/* REFORÇO: A tag <select> cria menus dropdown fechados. Excelente para dados padronizados (ENUM). */}
          <select id='village' value={village} onChange={(e) => setVillage(e.target.value)}>
            <option value="" disabled>Escolha sua vila</option>
            <option value="Folha">Folha</option>
            <option value="Areia">Areia</option>
            <option value="Névoa">Névoa</option>
            <option value="Pedra">Pedra</option>
            <option value="Nuvem">Nuvem</option>
          </select>
        </div>

        <div>
          <label htmlFor='element'>Elemento Principal:</label>
          <select id='element' value={mainElement} onChange={(e) => setMainElement(e.target.value)}>
            <option value="" disabled>Escolha seu elemento</option>
            <option value="Fogo">Fogo</option>
            <option value="Vento">Vento</option>
            <option value="Água">Água</option>
            <option value="Terra">Terra</option>
            <option value="Relâmpago">Relâmpago</option>
          </select>
        </div>

        <button type='submit'>Cadastrar</button>
      </form>
      </div>
    </div>
  )
}
