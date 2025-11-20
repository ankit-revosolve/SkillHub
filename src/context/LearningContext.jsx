import { createContext, useContext, useState } from "react";

const MyContext = createContext()

export const LearningContext = ({ children }) => {
    const [myLearning, setMyLearning] = useState([]);

    const addToMyLearning = (id) => {
        setMyLearning(prev =>
            prev.includes(id) ? prev : [...prev, id]
        );
    };
    const removeFromMyLearning = (id) => {
        setMyLearning(prev => prev.filter(c => c !== id))
    }

    return (
        <MyContext.Provider value={{ myLearning, addToMyLearning, removeFromMyLearning }}>
            {children}
        </MyContext.Provider>
    )
}

export const useLearning = () => useContext(MyContext);