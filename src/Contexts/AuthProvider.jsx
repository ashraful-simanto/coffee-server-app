import React from 'react';
import { AuthContext } from './AuthContext';
import {createUserWithEmailAndPassword, deleteUser, signInWithEmailAndPassword} from 'firebase/auth';
import { auth } from '../Firebase/firebase.init';

const AuthProvider = ({ children }) => {

    
  
    const createUser = (email, password) => {
      return createUserWithEmailAndPassword(auth, email, password);
    };
    const login=(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password);
    }
    const deleteUserInfo = (user)=>{
        return deleteUser(user);
    }
    const userInfo = {
        createUser,
        login,
        deleteUserInfo
      };

    return (
       <AuthContext value={userInfo}>
        {children}
       </AuthContext>
    );
};

export default AuthProvider;