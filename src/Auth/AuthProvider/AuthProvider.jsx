import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth } from '../../firebase/firebase.config'
import { AuthContext } from '../AuthContext/AuthContext'

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const logout =()=> {
       return signOut(auth)
    }
    const signUp = (email, pass) => {
       return createUserWithEmailAndPassword(auth, email, pass)
    }
    const signIn = (email, pass) => {
       return signInWithEmailAndPassword(auth, email, pass)
    }
    const userSingInWithGoogle =()=> {
        const provider = new GoogleAuthProvider();
      return  signInWithPopup(auth , provider)
    }
    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            console.log(currentUser);
            setUser(currentUser);
            // if firebase finish user auth check then loading turn false
            setLoading(false)
        })
        return () => {
            unSubscribe()
        }
    }, [])
    const authInfo = {
        signUp: signUp,
        signIn: signIn,
        user: user,
        loading: loading,
        setLoading : setLoading,
        logout : logout ,
        userSingInWithGoogle : userSingInWithGoogle ,

    }
    return (
        <AuthContext value={authInfo}>
            {children}
        </AuthContext>
    )
}

export default AuthProvider