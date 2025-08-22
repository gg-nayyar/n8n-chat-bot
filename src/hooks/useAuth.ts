import { useAuthenticationStatus, useUserData, useSignUpEmailPassword } from '@nhost/react';
export const useAuth = () => {
  const { isAuthenticated, isLoading } = useAuthenticationStatus();
  const user = useUserData();
  const signUpHook = useSignUpEmailPassword()

  const signUp = async (email: string, password: string) => {
    const result = await signUpHook.signUpEmailPassword(email, password)
    
    if (result.error) {
      throw new Error(result.error.message)
    }

    // Return info about verification status
    return {
      needsVerification: result.isSuccess && !isAuthenticated, // Successfully signed up but not authenticated
      isSignedIn: isAuthenticated, // Check if user is actually authenticated
      hasError: result.isError
    }
  }

  return {
    isAuthenticated,
    isLoading,
    user,
    signUp,
    isSignUpLoading: signUpHook.isLoading,
    signUpError: signUpHook.error
  };
};