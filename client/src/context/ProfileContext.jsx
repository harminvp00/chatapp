

import { createContext, useContext, useState } from 'react';
import { contextNotFound } from '../Errors/context.error';

const ProfileContext = createContext();
export default function ProfileProvider({ children }) {

    // states 
    const [profileEditMode, setProfileEditMode] = useState(false);

    // provide context to all children 
    return (
        <ProfileContext.Provider value={{ profileEditMode, setProfileEditMode }}>
            {children}
        </ProfileContext.Provider>
    )
}

export const useProfile = () => {
    const profile_context = useContext(ProfileContext);
    if (!profile_context) {
        throw new contextNotFound();
    }
    return profile_context;
}