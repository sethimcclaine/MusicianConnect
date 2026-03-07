import { createContext, useContext } from 'react';
export var DialogContext = createContext(undefined);
export var useDialogContext = function () {
    var context = useContext(DialogContext);
    if (context === undefined) {
        throw new Error('useDialogContext must be used within a DialogContextProvider');
    }
    return context;
};
