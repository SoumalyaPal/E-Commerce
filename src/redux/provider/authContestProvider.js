import { createContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '../../firebaseinit';
import { setCurrentUser, authSelector } from '../reducers/authReducer';

// Create a new authentication context
export const AuthContext = createContext();

// Context provider component to wrap the app
export const AuthContextProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector(authSelector);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      dispatch(setCurrentUser(user));
    });

    return () => unsubscribe();
  }, [dispatch]);

  return (
    <AuthContext.Provider value={{ currentUser }}>
      {children}
    </AuthContext.Provider>
  );
};
