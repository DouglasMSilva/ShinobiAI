import React, { useState } from 'react'
import Login from './Login';
import SignUp from './SignUp';
import styles from './Entry.module.css'

// 1. Importe a imagem aqui em cima (o Vite vai gerenciar o caminho correto para você)
import wallpaperNinja from './assets/wallpaper.jpg';
import welcome from './assets/Kakashi-intro.png';
import scroll from './assets/scroll.jpg';

export default function Entry() {
  
    const [visible, setVisible] = useState<boolean>(false);
    const [showLogin, setShowLogin] = useState<boolean>(false);
    const [showSignUp, setShowSignUp] = useState<boolean>(false);
    
    
    return (
    <div className={styles.bg} 
        style={{ backgroundImage: `url(${wallpaperNinja})` }}
        >
        <h1>Bem-vindo ao Mundo Ninja!</h1>
        <div className={styles.buttonDiv} onClick={() => setVisible(true)}>
            <img className={styles.scrollBtn} src={`${scroll}`} alt='entrar'/>
            <span className={styles.buttonText}>Entrar</span>
        </div>

        {visible && (
            <div className={styles.entryForm}>
                <h3>Bem-vindo!</h3>
                <button className={styles.closeBtn} onClick={() => setVisible(false)}>X</button>
                <div className={styles.btnGroup}>
                    <button 
                    className={styles.btn}
                    onClick={() => {
                        setShowLogin(true);
                        setVisible(false);
                    }}>
                        Entrar
                    </button>
                    <button
                     className={styles.btn}
                     onClick={() => {
                        setShowSignUp(true);
                        setVisible(false);
                        }}>
                        Cadastrar
                    </button>
                </div>
                
                <img className={styles.welcomeImg} src={`${welcome}`} alt='kakashi' />

            </div>
        )}

        {showLogin && (
            <div>
                <button className={styles.loginClose} onClick={() => setShowLogin(false)}>X</button>
                <Login />
            </div>    
        )}

        {showSignUp && (
            <div>
                <button className={styles.signUpClose} onClick={() => setShowSignUp(false)}>X</button>
                <SignUp />
            </div>
        )}

    </div>
  )
}
