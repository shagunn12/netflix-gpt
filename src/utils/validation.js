export const checkValidData = (isSignInForm, email, password, name) => {


    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    const isPasswordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    if (!isSignInForm) {
        const isNameValid = /^[a-zA-Z]{2,}\s[a-zA-Z]{2,}$/.test(name);
        if (!isNameValid) {
            return "Name is not valid";
        }
    }

    if (!isEmailValid) return "Email ID is not valid";
    if (!isPasswordValid) return "Password is not valid";

    return null;
};
